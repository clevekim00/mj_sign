package com.mj.sign.service

import com.fasterxml.jackson.databind.ObjectMapper
import org.springframework.beans.factory.annotation.Value
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty
import org.springframework.stereotype.Service
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import java.time.Duration

/** MJ Local LLM Hub adapter. Only sends text, never landmarks or session identifiers. */
@Service
@ConditionalOnProperty(name = ["sign.translation.provider"], havingValue = "mj")
class MjLlmProvider(
    private val mapper: ObjectMapper,
    @param:Value("\${sign.translation.hub-url}") hubUrl: String,
    @param:Value("\${sign.translation.hub-token}") private val token: String,
    @param:Value("\${sign.translation.model}") private val model: String,
    @param:Value("\${sign.translation.allow-external}") private val allowExternal: Boolean,
    @param:Value("\${sign.translation.timeout-ms}") timeoutMs: Long,
) : AiTranslationProvider {
    private val endpoint = URI.create(hubUrl.trimEnd('/') + "/v1/chat/completions")
    private val timeout = Duration.ofMillis(timeoutMs)
    private val client = HttpClient.newBuilder()
        .version(HttpClient.Version.HTTP_1_1)
        .connectTimeout(timeout)
        .build()

    init {
        require(token.isNotBlank() && model.isNotBlank()) { "Set MJ_HUB_TOKEN and the translation model" }
        require(endpoint.scheme == "https" || (endpoint.scheme == "http" &&
            endpoint.host in setOf("localhost", "127.0.0.1", "[::1]"))) { "Use HTTPS for remote hubs" }
    }

    internal fun request(systemPrompt: String, userPrompt: String): HttpRequest {
        val body = mapOf(
            "model" to model,
            "stream" to false,
            "metadata" to mapOf("policy_profile" to if (allowExternal) "external_allowed" else "local_only"),
            "messages" to listOf(
                mapOf("role" to "system", "content" to systemPrompt),
                mapOf("role" to "user", "content" to userPrompt),
            ),
        )
        return HttpRequest.newBuilder(endpoint)
            .timeout(timeout)
            .header("Authorization", "Bearer $token")
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString(mapper.writeValueAsString(body)))
            .build()
    }

    override fun generateResponse(systemPrompt: String, userPrompt: String): String {
        val response = client.send(request(systemPrompt, userPrompt), HttpResponse.BodyHandlers.ofString())
        check(response.statusCode() == 200) { "Hub returned HTTP ${response.statusCode()}" }
        return parse(response.body())
    }

    internal fun parse(body: String): String {
        val choice = mapper.readTree(body).path("choices").path(0)
        check(choice.path("finish_reason").asText() != "length") { "Incomplete Hub response" }
        return choice.path("message").path("content").textValue()?.trim().orEmpty()
    }
}
