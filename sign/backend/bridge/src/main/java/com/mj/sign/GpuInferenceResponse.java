package com.mj.sign;

public record GpuInferenceResponse(
        String session_id,
        String text,
        Boolean is_final,
        Number confidence,
        Number processing_time_ms,
        String model_version,
        String error,
        String protocol_version,
        String locale,
        String sign_language,
        String model_profile,
        String engine_mode
) {
    public GpuInferenceResponse(
            String session_id, String text, Boolean is_final, Number confidence,
            Number processing_time_ms, String model_version, String error,
            String protocol_version, String locale, String sign_language, String model_profile
    ) {
        this(session_id, text, is_final, confidence, processing_time_ms, model_version,
                error, protocol_version, locale, sign_language, model_profile, null);
    }

    public GpuInferenceResponse(
            String session_id,
            String text,
            Boolean is_final,
            Number confidence,
            Number processing_time_ms,
            String model_version,
            String error
    ) {
        this(session_id, text, is_final, confidence, processing_time_ms, model_version, error, null, null, null, null);
    }
}
