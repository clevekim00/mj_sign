package com.mj.sign.service

import org.springframework.ai.chat.client.ChatClient
import org.springframework.stereotype.Service
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty

/**
 * Spring AI ChatClient를 사용하여 Ollama 서버의 Gemma 모델과 통신하는 구현체
 */
@Service
@ConditionalOnProperty(name = ["sign.translation.provider"], havingValue = "ollama", matchIfMissing = true)
class GemmaService(
    chatClientBuilder: ChatClient.Builder
) : AiTranslationProvider {

    private val chatClient: ChatClient = chatClientBuilder.build()

    override fun generateResponse(systemPrompt: String, userPrompt: String): String {
        return chatClient.prompt()
            .system(systemPrompt)
            .user(userPrompt)
            .call()
            .content() ?: ""
    }
}
