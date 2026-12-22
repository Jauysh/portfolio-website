import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isValidWebhookSecret(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const ownerChatId = process.env.TELEGRAM_CHAT_ID;
    const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

    if (!botToken) {
      return NextResponse.json({ ok: true });
    }

    if (webhookSecret) {
      const headerSecret = req.headers.get("x-telegram-bot-api-secret-token");
      if (!isValidWebhookSecret(headerSecret, webhookSecret)) {
        return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
      }
    }

    const update = await req.json().catch(() => null);
    const message = update?.message;
    if (!message || !message.chat?.id) {
      return NextResponse.json({ ok: true });
    }

    const chatId = String(message.chat.id);
    const text = String(message.text || "").trim().slice(0, 2000);
    const fromUser = message.from || {};
    const firstName = String(fromUser.first_name || "Қонақ").slice(0, 100);
    const username = fromUser.username
      ? `@${String(fromUser.username).slice(0, 64)}`
      : "—";

    const sendTelegram = async (
      targetChatId: string,
      htmlText: string,
      replyMarkup?: Record<string, unknown>
    ) => {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(6000),
        body: JSON.stringify({
          chat_id: targetChatId,
          text: htmlText,
          parse_mode: "HTML",
          disable_web_page_preview: true,
          ...(replyMarkup ? { reply_markup: replyMarkup } : {}),
        }),
      });
    };

    const inlineKeyboard = {
      inline_keyboard: [
        [
          {
            text: "🌐 niaz.kz Платформасын ашу",
            web_app: { url: "https://niaz.kz" },
          },
        ],
        [
          {
            text: "🚀 18 B2B, AI & Rust Жүйесі",
            url: "https://niaz.kz/projects",
          },
          {
            text: "📡 Auto-Tender AI",
            url: "https://tenderscan.kz",
          },
        ],
        [
          {
            text: "📩 B2B Демо сұрау",
            url: "https://niaz.kz/contact",
          },
          {
            text: "💬 Тікелей жазу (@jauysh)",
            url: "https://t.me/jauysh",
          },
        ],
      ],
    };

    if (text.startsWith("/start")) {
      const welcome = [
        `👋 Сәлеметсіз бе, <b>${escapeHtml(firstName)}</b>!`,
        ``,
        `🏛 <b>niaz.kz (ЖК «NIAZ»)</b> — <b>Азамат Жауыштың</b> ресми B2B өнімдер экожүйесі мен инженерлік ассистентіне қош келдіңіз.`,
        ``,
        `<b>Негізгі коммерциялық өнімдер мен экожүйе (18 жүйе):</b>`,
        `• 📡 <b>Auto-Tender GovTech AI</b> (tenderscan.kz) — 5 портал, 4-қабатты ЖИ, Kaspi + Polar.sh`,
        `• 🧠 <b>OmniCheck v2 AI</b> (omnicheck.niaz.kz) — Дәптер тексеру, Mastery Recovery & GDPR Shield`,
        `• ⚡ <b>OpenNote &amp; UnlockBoard</b> (opennote.niaz.kz) — 2.3 МБ Rust смарт-тақта &amp; Ed25519 MDM`,
        `• 🏛 <b>8-Кампустық K-12 OS, Factura (Rust 1.1 МБ) &amp; OMR Hardware</b>`,
        ``,
        `👇 Төмендегі батырмалар арқылы платформаны ашыңыз немесе осы чатқа сұрағыңызды жаза беріңіз — хабарламаңыз тікелей Азаматқа жетеді!`,
      ].join("\n");

      await sendTelegram(chatId, welcome, inlineKeyboard);
      return NextResponse.json({ ok: true });
    }

    if (text.startsWith("/projects")) {
      const projectsText = [
        `🚀 <b>niaz.kz — 18 Өндірістік AI, Rust &amp; Enterprise Жүйесі:</b>`,
        ``,
        `1️⃣ <b>Auto-Tender GovTech AI</b> — <a href="https://niaz.kz/projects/auto-tender">Case Study</a>`,
        `2️⃣ <b>OmniCheck v2 Agentic AI</b> — <a href="https://niaz.kz/projects/omnicheck">Case Study</a>`,
        `3️⃣ <b>OpenNote (2.3 MB Rust Tauri v2)</b> — <a href="https://niaz.kz/projects/opennote">Case Study</a>`,
        `4️⃣ <b>UnlockBoard (Rust Ed25519 MDM)</b> — <a href="https://niaz.kz/projects/unlockboard">Case Study</a>`,
        `5️⃣ <b>Core K-12 SIS (481→1 DB SSOT)</b> — <a href="https://niaz.kz/projects/core-sis">Case Study</a>`,
        `6️⃣ <b>Factura B2B (1.1 MB Rust FinTech)</b> — <a href="https://niaz.kz/projects/factura-b2b">Case Study</a>`,
        `7️⃣ <b>OMR Exam Platform (Sekonic SR-6000)</b> — <a href="https://niaz.kz/projects/omr-platform">Case Study</a>`,
        `8️⃣ <b>LuminaMath &amp; Infomatrix</b> — <a href="https://niaz.kz/projects/luminamath">Case Study</a>`,
        `9️⃣ <b>«Береке» 5-Tab Family OS</b> — <a href="https://niaz.kz/projects/my-family">Case Study</a>`,
        `🔟 <b>8-Site SD-WAN, Smart TV &amp; Proxmox 9.2</b> — <a href="https://niaz.kz/projects/school-it-infra">Case Study</a>`,
        ``,
        `🔗 Барлық 18 жоба каталогы: <a href="https://niaz.kz/projects">niaz.kz/projects</a>`,
      ].join("\n");

      await sendTelegram(chatId, projectsText, inlineKeyboard);
      return NextResponse.json({ ok: true });
    }

    if (text.startsWith("/contact")) {
      const contactText = [
        `📩 <b>B2B Демо, Лицензиялау және Архитектуралық Консалтинг:</b>`,
        ``,
        `• 🌐 Веб-форма: <a href="https://niaz.kz/contact">niaz.kz/contact</a>`,
        `• 💬 Telegram: @jauysh`,
        `• ✉️ Email: <code>a.jauysh@gmail.com</code>`,
        ``,
        `Немесе сұрағыңызды / телефон нөміріңізді дәл осы ботқа жазып жіберіңіз — біз сізбен бірден хабарласамыз!`,
      ].join("\n");

      await sendTelegram(chatId, contactText, inlineKeyboard);
      return NextResponse.json({ ok: true });
    }

    // Forward any direct message from a visitor to the owner
    if (ownerChatId && chatId !== ownerChatId && text) {
      const forwardMsg = [
        `💬 <b>Ботқа жаңа хабарлама келді (@jauysh_portfolio_web_bot)</b>`,
        ``,
        `👤 <b>Аты:</b> ${escapeHtml(firstName)} (${escapeHtml(username)})`,
        `🆔 <b>Chat ID:</b> <code>${escapeHtml(chatId)}</code>`,
        `📝 <b>Хабарлама:</b>`,
        escapeHtml(text),
      ].join("\n");

      await sendTelegram(ownerChatId, forwardMsg);
      await sendTelegram(
        chatId,
        `✅ Рахмет, <b>${escapeHtml(firstName)}</b>! Сіздің хабарламаңыз Азамат Жауышқа тікелей жеткізілді. Жақын арада жауап береміз!`,
        inlineKeyboard
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
