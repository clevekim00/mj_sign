package com.mj.sign.service

/** Text-only contract shared by Ollama and MJ Local LLM Hub. */
fun interface AiTranslationProvider {
    fun generateResponse(systemPrompt: String, userPrompt: String): String
}
