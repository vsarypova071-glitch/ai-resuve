@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

:root {
  --tg-theme-bg-color: #ffffff;
  --tg-theme-text-color: #000000;
  --tg-theme-hint-color: #999999;
  --tg-theme-link-color: #2481cc;
  --tg-theme-button-color: #2481cc;
  --tg-theme-button-text-color: #ffffff;
  --tg-theme-secondary-bg-color: #efeff3;
}

body {
  background-color: var(--tg-theme-bg-color);
  color: var(--tg-theme-text-color);
  font-family: var(--font-sans);
  margin: 0;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}

.tg-secondary-bg {
  background-color: var(--tg-theme-secondary-bg-color);
}

.tg-button {
  background-color: var(--tg-theme-button-color);
  color: var(--tg-theme-button-text-color);
}

.tg-text-hint {
  color: var(--tg-theme-hint-color);
}

.tg-link {
  color: var(--tg-theme-link-color);
}

/* Custom scrollbar for better look in TG */
::-webkit-scrollbar {
  width: 4px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--tg-theme-hint-color);
  border-radius: 10px;
}
