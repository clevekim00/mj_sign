package com.mj.sign.service

import com.fasterxml.jackson.databind.ObjectMapper
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.Test
import java.net.http.HttpResponse

class MjLlmProviderTest {
    private val mapper = ObjectMapper()

    private fun hub(external: Boolean = false, url: String = "http://127.0.0.1:3210") =
        MjLlmProvider(mapper, url, "test-token", "llm:translator", external, 1000)

    @Test
    fun verifiesLocalAndExternalHubContracts() {
        for (external in listOf(false, true)) {
            val request = hub(external).request("system prompt", "나 밥 먹다")
            assertEquals("/v1/chat/completions", request.uri().path)
            assertEquals("Bearer test-token", request.headers().firstValue("Authorization").get())
            val subscriber = HttpResponse.BodySubscribers.ofByteArray()
            val publisher = request.bodyPublisher().get()
            publisher.subscribe(object : java.util.concurrent.Flow.Subscriber<java.nio.ByteBuffer> {
                override fun onSubscribe(subscription: java.util.concurrent.Flow.Subscription) = subscriber.onSubscribe(subscription)
                override fun onNext(item: java.nio.ByteBuffer) = subscriber.onNext(listOf(item))
                override fun onError(error: Throwable) = subscriber.onError(error)
                override fun onComplete() = subscriber.onComplete()
            })
            val json = mapper.readTree(subscriber.body.toCompletableFuture().join())
            assertEquals("llm:translator", json["model"].asText())
            assertFalse(json["stream"].asBoolean())
            assertEquals("나 밥 먹다", json["messages"][1]["content"].asText())
            assertEquals(if (external) "external_allowed" else "local_only", json["metadata"]["policy_profile"].asText())
        }
        assertThrows(IllegalArgumentException::class.java) { hub(url = "http://remote.example") }
        assertEquals("안녕하세요", hub().parse("""{"choices":[{"message":{"content":" 안녕하세요 "}}]}"""))
        assertThrows(IllegalStateException::class.java) { hub().parse("""{"choices":[{"finish_reason":"length"}]}""") }
    }

    @Test
    fun languagesAndProviderFailure() {
        val echo = SignTranslationService { system, _ -> system }
        val failed = SignTranslationService { _, _ -> error("offline") }
        for ((locale, language) in mapOf("ko" to "Korean", "en" to "English", "ja" to "Japanese",
            "zh" to "Chinese", "fr" to "French", "de" to "German", "es" to "Spanish")) {
            assertTrue(echo.translateKeywords(listOf("hello"), locale, "ksl").contains(language))
        }
        assertEquals("original text", failed.translateKeywords(listOf("original", "text")))
    }
}
