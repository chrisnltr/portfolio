<template>
  <div
    ref="containerRef"
    class="cf-turnstile-host flex justify-center min-h-[65px]"
    aria-label="Cloudflare Turnstile"
  />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { loadTurnstileScript } from "~/utils/turnstile";

const props = withDefaults(
  defineProps<{
    siteKey: string;
    modelValue?: string;
    theme?: "dark" | "light" | "auto";
  }>(),
  {
    modelValue: "",
    theme: "dark",
  },
);

const emit = defineEmits<{
  "update:modelValue": [token: string];
  /** Widget could not load or run. `code` is Cloudflare's client error code. */
  error: [code: string];
  /** Widget produced a token again after an earlier error. */
  recovered: [];
}>();

const containerRef = ref<HTMLElement | null>(null);
let widgetId: string | undefined;

function renderWidget() {
  if (!containerRef.value || !window.turnstile || !props.siteKey) {
    return;
  }

  if (widgetId !== undefined) {
    window.turnstile.remove(widgetId);
    widgetId = undefined;
  }

  containerRef.value.innerHTML = "";
  widgetId = window.turnstile.render(containerRef.value, {
    sitekey: props.siteKey,
    theme: props.theme,
    callback: (token: string) => {
      emit("update:modelValue", token);
      emit("recovered");
    },
    "expired-callback": () => {
      emit("update:modelValue", "");
    },
    "error-callback": (code?: string) => {
      emit("update:modelValue", "");
      emit("error", String(code || "unknown"));
      // Let Turnstile apply its own retry logic for transient errors.
      return false;
    },
  });
}

function reset() {
  emit("update:modelValue", "");
  if (widgetId !== undefined && window.turnstile) {
    window.turnstile.reset(widgetId);
  } else {
    renderWidget();
  }
}

defineExpose({ reset });

onMounted(async () => {
  try {
    // A blocked script (network, content blocker) may never fire load/error.
    await Promise.race([
      loadTurnstileScript(),
      new Promise((_, reject) =>
        window.setTimeout(() => reject(new Error("Turnstile script timeout")), 15000),
      ),
    ]);
    renderWidget();
  } catch (err) {
    console.error("Turnstile init error:", err);
    emit("error", "script-load");
  }
});

watch(
  () => props.siteKey,
  () => {
    if (window.turnstile) {
      renderWidget();
    }
  },
);

onBeforeUnmount(() => {
  if (widgetId !== undefined && window.turnstile) {
    window.turnstile.remove(widgetId);
    widgetId = undefined;
  }
});
</script>
