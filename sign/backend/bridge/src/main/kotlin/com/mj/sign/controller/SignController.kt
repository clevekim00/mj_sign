package com.mj.sign.controller

import com.mj.sign.SignLanguageResolver
import org.springframework.http.HttpStatus
import org.springframework.web.server.ResponseStatusException
import com.mj.sign.service.SignTranslationService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.media.Schema
import io.swagger.v3.oas.annotations.tags.Tag
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

/**
 * 수어 인식 클라이언트의 번역 요청을 처리하는 컨트롤러
 */
@Tag(name = "Sign Translation", description = "수어 번역 및 문장 보정 API")
@RestController
@RequestMapping("/api/v2")
class SignController(
    private val translationService: SignTranslationService,
    private val resolver: SignLanguageResolver
) {

    @Operation(
        summary = "수어 키워드 번역",
        description = "인식된 수어 키워드 목록을 받아 설정된 LLM으로 보정합니다. 실패하면 원문을 반환합니다."
    )
    @PostMapping("/translate")
    fun translate(@RequestBody request: TranslationRequest): TranslationResponse {
        if (request.keywords.isEmpty() || request.keywords.size > 128 ||
            request.keywords.any { it.isNullOrBlank() } || request.keywords.joinToString(" ").length > 4096) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid keywords")
        }
        val context = try {
            resolver.resolve(request.locale, request.sign_language, null)
        } catch (e: IllegalArgumentException) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, e.message)
        }
        val result = translationService.translateKeywords(request.keywords, context.locale(), context.sign_language())
        return TranslationResponse(translatedText = result)
    }
}

/**
 * 요청 DTO
 */
@Schema(description = "번역 요청 데이터")
data class TranslationRequest(
    @Schema(description = "인식된 수어 키워드 목록", example = "[\"나\", \"밥\", \"먹다\"]")
    val keywords: List<String> = emptyList(),
    val locale: String? = null,
    val sign_language: String? = null
)

@Schema(description = "번역 응답 데이터")
data class TranslationResponse(
    @Schema(description = "보정된 문장 또는 원문", example = "나는 밥을 먹었습니다.")
    val translatedText: String
)
