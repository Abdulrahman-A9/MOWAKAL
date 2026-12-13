(function () {
  "use strict";

  const knowledge = [
    {
      id: "request-service",
      triggers: ["كيف أطلب خدمة", "كيف اطلب خدمة", "طلب خدمة قانونية", "submit a request", "request a legal service", "new service request"],
      keywords: ["الخدمات", "طلب", "إرسال", "نموذج", "service", "request", "submit", "form"],
      answer: {
        ar: "افتح «الخدمات القانونية»، واختر الخدمة المناسبة، ثم اكتب عنوانًا ووصفًا موجزًا لما تحتاجه. راجع التفاصيل قبل الإرسال. بعد ذلك يمكنك متابعة الطلب من لوحة العميل ضمن «طلباتي». لا ترفق مستندات حساسة إلا عبر وسيلة رفع آمنة ظاهرة في المنصة.",
        en: "Open Legal services, choose the service you need, and add a title with a short description. Review the details before submitting. You can then follow the request under My requests in your client dashboard. Only upload sensitive documents through a secure upload option shown in the platform."
      },
      links: [{ path: "services.html", ar: "تصفّح الخدمات", en: "Browse services" }, { path: "client/requests.html", ar: "طلباتي", en: "My requests" }]
    },
    {
      id: "find-lawyer",
      triggers: ["كيف أجد محامي", "كيف ابحث عن محامي", "أبحث عن محامي", "find a lawyer", "search for a lawyer", "lawyer directory"],
      keywords: ["محامي", "المحامين", "دليل", "بحث", "تخصص", "مدينة", "lawyer", "lawyers", "directory", "search", "practice area", "city"],
      answer: {
        ar: "من صفحة «المحامون» ابحث بالاسم أو التخصص، ثم استخدم فلتر المدينة. افتح الملف المهني لمراجعة الخبرة ومجالات الخدمة والأتعاب والمواعيد، وبعدها يمكنك طلب استشارة.",
        en: "Open Lawyers and search by name or practice area, then filter by city. View a lawyer’s profile to review their experience, services, fees, and availability. You can then request a consultation."
      },
      links: [{ path: "client/lawyers.html", ar: "استعراض المحامين", en: "Browse lawyers" }]
    },
    {
      id: "track-request",
      triggers: ["كيف أتابع طلبي", "حالة طلبي", "أين طلبي", "track my request", "request status", "where is my request"],
      keywords: ["متابعة", "حالة", "طلب", "طلباتي", "track", "status", "request", "requests"],
      answer: {
        ar: "افتح لوحة العميل ثم «طلباتي» لعرض الطلبات المرتبطة بحسابك وحالتها. افتح الطلب لمراجعة آخر تحديث. إذا لم يظهر، تأكد من الدخول بالحساب الذي أرسل الطلب.",
        en: "Open your client dashboard and select My requests to see requests linked to your account and their status. Open a request for its latest update. If it is missing, make sure you signed in with the account that submitted it."
      },
      links: [{ path: "client/requests.html", ar: "فتح طلباتي", en: "Open My requests" }]
    },
    {
      id: "review-requests",
      triggers: ["كيف أراجع الطلبات الجديدة", "قبول طلب جديد", "إدارة طلبات العملاء", "review new requests", "accept a new request", "manage client requests"],
      keywords: ["طلبات جديدة", "قبول طلب", "طلبات العملاء", "review requests", "new request", "accept request", "client requests"],
      answer: {
        ar: "من لوحة المحامي افتح «الطلبات». راجع ملخص الطلب والبيانات التي شاركها العميل، ثم اختر الإجراء المناسب من صفحة الطلب. تظهر لك الطلبات المسندة إلى حسابك فقط.",
        en: "In the lawyer dashboard, open Requests. Review the request summary and the information shared by the client, then choose an available action on the request page. You only see requests assigned to your account."
      },
      links: [{ path: "lawyer/requests.html", ar: "فتح الطلبات", en: "Open Requests" }]
    },
    {
      id: "consultation",
      triggers: ["كيف أحجز استشارة", "طلب استشارة", "موعد استشارة", "book a consultation", "request a consultation", "consultation appointment"],
      keywords: ["استشارة", "استشارات", "موعد", "حجز", "consultation", "appointment", "book"],
      answer: {
        ar: "يمكنك طلب الاستشارة من كتالوج الخدمات أو من ملف المحامي. اكتب موضوع الطلب والوقت أو طريقة التواصل المناسبة إن ظهرت لك، ثم تابع التأكيد من «الاستشارات» و«المواعيد». لا يُعد الموعد مؤكدًا حتى يظهر في حسابك.",
        en: "Request a consultation from the services catalogue or a lawyer’s profile. Add the topic and your preferred time or contact method if those options are shown, then check Consultations and Appointments for confirmation. A time is not confirmed until it appears in your account."
      },
      links: [{ path: "services.html", ar: "الخدمات القانونية", en: "Legal services" }, { path: "client/appointments.html", ar: "المواعيد", en: "Appointments" }]
    },
    {
      id: "lawyer-onboarding",
      triggers: ["كيف أنضم كمحامي", "تسجيل محامي", "أنا محامي جديد", "join as a lawyer", "lawyer registration", "become a lawyer"],
      keywords: ["انضمام", "محامي", "تسجيل", "توثيق", "رخصة", "join", "lawyer", "register", "verification", "licence", "license"],
      answer: {
        ar: "أنشئ حسابًا واختر نوع «محامٍ»، ثم أكمل بيانات الترخيص والملف المهني والنبذة ومجالات الخدمة. يبقى الملف بانتظار المراجعة قبل ظهوره للعملاء. لا ترسل رقم الرخصة أو وثائقك داخل هذه المحادثة.",
        en: "Create an account and choose Lawyer, then complete your licence details, professional profile, bio, and practice areas. Your profile remains under review before it is shown to clients. Do not send your licence number or documents in this chat."
      },
      links: [{ path: "register.html", ar: "إنشاء حساب", en: "Create an account" }, { path: "lawyer/profile.html", ar: "الملف المهني", en: "Professional profile" }]
    },
    {
      id: "lawyer-profile",
      triggers: ["تعديل الملف المهني", "كيف أضيف نبذة", "مجالات الخدمة", "edit my professional profile", "update my lawyer profile", "add practice areas"],
      keywords: ["الملف المهني", "نبذة", "مجالات", "الخبرة", "الرخصة", "الأتعاب", "profile", "bio", "practice areas", "experience", "licence", "license", "fees"],
      answer: {
        ar: "من لوحة المحامي افتح «الملف المهني». حدّث التخصص والخبرة والأتعاب والمواعيد، واكتب نبذة مهنية واضحة وأضف مجالات الخدمة. احفظ التغييرات، ثم راجع معاينة الملف. بعض التعديلات قد تحتاج إلى مراجعة قبل ظهورها للعملاء.",
        en: "In the lawyer dashboard, open Professional profile. Update your practice area, experience, fees, and availability, then add a clear bio and your services. Save and review the profile preview. Some changes may require review before clients can see them."
      },
      links: [{ path: "lawyer/profile.html", ar: "فتح الملف المهني", en: "Open Professional profile" }]
    },
    {
      id: "messages",
      triggers: ["كيف أرسل رسالة للمحامي", "لا تظهر الرسائل", "محادثة مع المحامي", "message my lawyer", "messages are missing", "chat with my lawyer"],
      keywords: ["رسائل", "محادثة", "محامي", "تواصل", "messages", "conversation", "lawyer", "contact", "chat"],
      answer: {
        ar: "تظهر المحادثات المرتبطة بالطلبات بعد ربط الطلب بمحامٍ. افتح «الرسائل» من لوحة حسابك. إذا لم تظهر محادثة، فقد لا يكون هناك طلب مسند إلى محامٍ بعد.",
        en: "Conversations linked to a request appear after a lawyer is assigned to it. Open Messages in your dashboard. If no conversation appears, a lawyer may not have been assigned to your request yet."
      },
      links: [{ path: "client/messages.html", ar: "فتح الرسائل", en: "Open Messages" }]
    },
    {
      id: "appointments",
      triggers: ["أين أجد مواعيدي", "عرض المواعيد", "تقويم المحامي", "where are my appointments", "view appointments", "lawyer calendar"],
      keywords: ["مواعيد", "تقويم", "جلسة", "موعد", "appointments", "calendar", "session", "meeting"],
      answer: {
        ar: "يعرض العميل المواعيد من «المواعيد» في لوحته، ويعرضها المحامي من «التقويم». تظهر المواعيد المرتبطة بالطلبات المتاحة لحسابك. راجع تفاصيل الطلب إذا كنت تنتظر تأكيدًا.",
        en: "Clients can find appointments in their dashboard. Lawyers can use Calendar. Only appointments linked to requests available to your account appear there. Check the request details if you are waiting for confirmation."
      },
      links: [{ path: "client/appointments.html", ar: "مواعيد العميل", en: "Client appointments" }, { path: "lawyer/calendar.html", ar: "تقويم المحامي", en: "Lawyer calendar" }]
    },
    {
      id: "service-fees",
      triggers: ["كم سعر الخدمة", "كم أتعاب المحامي", "رسوم الاستشارة", "service price", "lawyer fees", "consultation fee", "how much does it cost"],
      keywords: ["سعر", "أسعار", "أتعاب", "رسوم", "تكلفة", "price", "prices", "fees", "cost", "sar"],
      answer: {
        ar: "تختلف الأتعاب بحسب الخدمة ونطاق العمل، وقد يعرض ملف المحامي سعرًا استرشاديًا للاستشارة. راجع السعر الظاهر في الملف أو تفاصيل الخدمة، واطلب توضيح النطاق قبل الاتفاق.",
        en: "Fees depend on the service and its scope. A lawyer’s profile may show an indicative consultation fee. Review the amount shown on the profile or service page, and clarify the scope before agreeing."
      },
      links: [{ path: "client/lawyers.html", ar: "مقارنة ملفات المحامين", en: "Compare lawyer profiles" }]
    },
    {
      id: "privacy",
      triggers: ["هل تحفظ المحادثة", "هل تقرأ بياناتي", "خصوصية محمد", "هل ترسلون بياناتي", "does this chat get saved", "can you read my case", "assistant privacy", "is my data sent"],
      keywords: ["خصوصية", "بيانات", "تحفظ", "تخزن", "محادثة", "مستند", "privacy", "data", "store", "save", "chat", "document"],
      answer: {
        ar: "محمد يعمل داخل صفحة المنصة ويطابق سؤالك مع إرشادات مضمّنة فيها؛ لا يرسل السؤال إلى مزوّد ذكاء اصطناعي خارجي ولا يحفظ سجل المحادثة. ولا يستطيع قراءة طلباتك أو رسائلك أو مستنداتك. تجنّب مشاركة معلومات القضية أو بياناتك الخاصة هنا.",
        en: "Mohammed works in the page and matches your question against guidance built into the site. Your question is not sent to an external AI provider, and the conversation is not saved. The assistant cannot read your requests, messages, or documents. Avoid sharing case details or personal information here."
      }
    },
    {
      id: "legal-advice",
      triggers: ["أعطني رأيًا قانونيًا", "هل أكسب القضية", "ماذا أفعل في قضيتي", "هل يحق لي", "give me legal advice", "will i win my case", "what should i do in my case", "is it legal"],
      keywords: ["رأي قانوني", "قضيتي", "أكسب القضية", "هل يحق", "استشارة قانونية", "legal advice", "my case", "legal opinion", "is it legal"],
      answer: {
        ar: "أستطيع إرشادك إلى استخدام المنصة، لكنني لا أقيّم الوقائع ولا أقدّم رأيًا قانونيًا شخصيًا أو أتوقع نتيجة قضية. للحصول على مشورة مناسبة، اختر محاميًا مختصًا وناقش التفاصيل معه عبر قناة مهنية آمنة.",
        en: "I can guide you around the platform, but I cannot assess your facts, provide personal legal advice, or predict a case outcome. For advice tailored to your situation, choose a qualified lawyer and discuss the details through a secure professional channel."
      },
      links: [{ path: "client/lawyers.html", ar: "ابحث عن محامٍ", en: "Find a lawyer" }]
    },
    {
      id: "language",
      triggers: ["كيف أغير اللغة", "اللغة الإنجليزية", "تغيير لغة المنصة", "change the language", "switch to english", "english language"],
      keywords: ["اللغة", "إنجليزي", "عربي", "language", "english", "arabic", "translate"],
      answer: {
        ar: "يعرض زر اللغة اللغة التي يمكنك الانتقال إليها: اضغط «English» للتبديل إلى الإنجليزية، أو «Arabic» للتبديل إلى العربية. يحفظ الموقع اختيارك في هذا المتصفح.",
        en: "The language button shows the language you can switch to: choose Arabic to switch to Arabic, or English to switch back to English. Your choice is remembered in this browser."
      }
    },
    {
      id: "sign-in",
      triggers: ["كيف أسجل الدخول", "لا يظهر اسمي", "لوحة حسابي", "sign in", "my name is missing", "open my dashboard"],
      keywords: ["دخول", "تسجيل", "اسم", "لوحة", "حساب", "sign in", "login", "name", "dashboard", "account"],
      answer: {
        ar: "سجّل الدخول بالبريد الإلكتروني وكلمة المرور المرتبطين بحسابك. بعد الدخول، استخدم اسمك أو رابط لوحة العمل في أعلى الصفحة لفتح مساحة العميل أو المحامي. إذا عاد الموقع إلى صفحة الدخول، فتحقق من حالة الخادم أو انتهت صلاحية الجلسة.",
        en: "Sign in with the email and password for your account. Once signed in, use your name or the workspace link at the top of the page to open your client or lawyer area. If you are sent back to sign-in, check the server status or whether your session has expired."
      },
      links: [{ path: "login.html", ar: "تسجيل الدخول", en: "Sign in" }]
    },
    {
      id: "general-help",
      triggers: ["ماذا تستطيع أن تفعل", "كيف تساعدني", "ما الذي يمكنك فعله", "what can you do", "how can you help", "what can i ask"],
      keywords: ["مساعدة", "تستطيع", "تساعدني", "help", "can you", "ask"],
      answer: {
        ar: "أساعدك في فهم خطوات استخدام MOWAKAL: تصفّح المحامين والخدمات، إرسال الطلبات ومتابعتها، حساب المحامي وملفه المهني، والمواعيد والخصوصية. لا أقدّم رأيًا قانونيًا شخصيًا.",
        en: "I can help you use MOWAKAL: browse lawyers and services, submit and follow requests, manage a lawyer account and profile, and find appointments and privacy information. I do not provide personal legal advice."
      }
    }
  ];

  const suggestions = {
    client: {
      ar: ["كيف أطلب خدمة قانونية؟", "كيف أجد محاميًا مناسبًا؟", "أين أتابع حالة طلبي؟", "كيف يحافظ محمد على خصوصيتي؟"],
      en: ["How do I request a legal service?", "How can I find a suitable lawyer?", "Where can I track my request?", "How does Mohammed protect my privacy?"]
    },
    lawyer: {
      ar: ["كيف أراجع طلبًا جديدًا؟", "كيف أعدّل ملفي المهني؟", "أين أتابع المواعيد؟", "كيف يحافظ محمد على خصوصيتي؟"],
      en: ["How do I review a new request?", "How can I update my profile?", "Where can I find my calendar?", "How does Mohammed protect my privacy?"]
    }
  };

  const fallback = {
    ar: "ما وجدت إجابة موثوقة لسؤالك، ولا أريد أن أخمّن. أعد صياغته حول استخدام المنصة، أو تواصل مع محامٍ إذا كان سؤالك يتطلب رأيًا قانونيًا. لا تشارك تفاصيل قضيتك أو مستنداتك هنا.",
    en: "I couldn’t find a reliable answer, and I don’t want to guess. Try rephrasing your question about using the platform, or contact a lawyer if you need legal advice. Please don’t share case details or documents here."
  };

  const normalize = (value) => String(value || "")
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^a-z0-9\u0600-\u06ff\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  function findAnswer(question) {
    const query = normalize(question);
    if (query.length < 3) return null;
    let best = null;
    let bestScore = 0;
    for (const item of knowledge) {
      let score = 0;
      for (const trigger of item.triggers) {
        const phrase = normalize(trigger);
        if (phrase && query.includes(phrase)) score = Math.max(score, 8 + Math.min(phrase.length / 20, 2));
      }
      const queryTokens = new Set(query.split(" ").filter((token) => token.length > 2));
      for (const keyword of item.keywords) {
        const normalized = normalize(keyword);
        if (!normalized) continue;
        if (query.includes(normalized)) score += normalized.length > 4 ? 2.5 : 1.4;
        else if (normalized.includes(" ")) {
          const hits = normalized.split(" ").filter((token) => token.length > 2 && queryTokens.has(token)).length;
          score += hits * 0.8;
        } else if (queryTokens.has(normalized)) score += 1.2;
      }
      if (score > bestScore) { best = item; bestScore = score; }
    }
    return bestScore >= 2.5 ? best : null;
  }

  function init() {
    if (document.querySelector("[data-mohammed-assistant]")) return;
    const role = document.body.dataset.role;
    const page = document.body.dataset.page;
    if (!(["client", "lawyer"].includes(role) || ["home", "lawyers", "lawyer-profile", "services", "service-request"].includes(page))) return;

    const widget = document.createElement("div");
    widget.className = "mohammed-assistant";
    widget.dataset.mohammedAssistant = "";
    widget.dataset.noAutoTranslate = "";
    widget.innerHTML = '<button class="mohammed-assistant__launcher" type="button" data-launcher aria-haspopup="dialog" aria-expanded="false"><span class="mohammed-assistant__spark" aria-hidden="true">✦</span><span data-launcher-label></span></button>' +
      '<section class="mohammed-assistant__panel" data-panel role="dialog" aria-modal="false" aria-labelledby="mohammed-assistant-title" hidden><header class="mohammed-assistant__header"><span class="mohammed-assistant__mark" aria-hidden="true">✦</span><span class="mohammed-assistant__identity"><strong id="mohammed-assistant-title" data-title></strong><small data-subtitle></small></span><span class="mohammed-assistant__controls"><button class="mohammed-assistant__control" type="button" data-minimize></button><button class="mohammed-assistant__control" type="button" data-close></button></span></header><div class="mohammed-assistant__body"><p class="mohammed-assistant__privacy" data-privacy></p><div class="mohammed-assistant__messages" data-messages role="log" aria-live="polite" aria-relevant="additions text"></div><div class="mohammed-assistant__suggestions" data-suggestions></div><form class="mohammed-assistant__form" data-form><textarea class="mohammed-assistant__input" data-input rows="1" maxlength="400"></textarea><button class="mohammed-assistant__send" type="submit" data-send></button></form></div></section>';
    document.body.appendChild(widget);

    const launcher = widget.querySelector("[data-launcher]");
    const panel = widget.querySelector("[data-panel]");
    const messagesElement = widget.querySelector("[data-messages]");
    const suggestionsElement = widget.querySelector("[data-suggestions]");
    const input = widget.querySelector("[data-input]");
    const form = widget.querySelector("[data-form]");
    const history = [];
    let minimized = false;
    let greeted = false;

    const locale = () => window.MOWAKAL_I18N?.language === "en" ? "en" : "ar";
    const copy = {
      ar: {
        launcher: "مساعدة محمد", title: "محمد", subtitle: "مساعد MOWAKAL", greeting: "أهلًا، أنا محمد. كيف أقدر أساعدك اليوم؟",
        privacy: "تبقى رسالتك في هذا المتصفح ولا تُرسل إلى خدمة ذكاء اصطناعي خارجية. تجنّب مشاركة تفاصيل القضية أو المستندات.",
        placeholder: "اكتب سؤالك هنا...", send: "إرسال", close: "إغلاق المساعد", minimize: "تصغير المساعد", expand: "توسيع المساعد",
        lawyerLink: "استعراض المحامين", servicesLink: "الخدمات القانونية", requestLink: "طلباتي", profileLink: "الملف المهني", appointmentsLink: "المواعيد"
      },
      en: {
        launcher: "Ask Mohammed", title: "Mohammed", subtitle: "MOWAKAL assistant", greeting: "Hi, I’m Mohammed. How can I help you today?",
        privacy: "Your question stays in this browser and is not sent to an external AI service. Avoid sharing case details or documents.",
        placeholder: "Ask a question...", send: "Send", close: "Close assistant", minimize: "Minimize assistant", expand: "Expand assistant",
        lawyerLink: "Browse lawyers", servicesLink: "Legal services", requestLink: "My requests", profileLink: "Professional profile", appointmentsLink: "Appointments"
      }
    };

    function linkLabel(path) {
      if (role === "lawyer" && path === "client/requests.html") return locale() === "en" ? "Requests" : "الطلبات";
      if (role === "lawyer" && path === "client/appointments.html") return locale() === "en" ? "Calendar" : "التقويم";
      if (role === "lawyer" && path === "client/messages.html") return locale() === "en" ? "Messages" : "الرسائل";
      if (path === "services.html") return copy[locale()].servicesLink;
      if (path === "client/requests.html") return copy[locale()].requestLink;
      if (path === "lawyer/profile.html") return copy[locale()].profileLink;
      if (path.includes("appointments")) return copy[locale()].appointmentsLink;
      return copy[locale()].lawyerLink;
    }

    function linkDestination(path) {
      if (role === "lawyer") {
        if (path === "client/requests.html") return "lawyer/requests.html";
        if (path === "client/appointments.html") return "lawyer/calendar.html";
        if (path === "client/messages.html") return "lawyer/messages.html";
      }
      return path;
    }

    function answerText(item, language) {
      if (role === "lawyer" && item.entry?.id === "track-request") {
        return language === "en"
          ? "Open Requests in your lawyer dashboard to review requests assigned to your account and check their latest status."
          : "افتح «الطلبات» في لوحة المحامي لمراجعة الطلبات المسندة إلى حسابك ومتابعة آخر حالاتها.";
      }
      return item.type === "greeting" ? copy[language].greeting : item.entry ? item.entry.answer[language] : fallback[language];
    }

    function renderMessages() {
      const language = locale();
      messagesElement.replaceChildren();
      const items = greeted ? [{ type: "greeting" }, ...history] : [];
      for (const item of items) {
        const bubble = document.createElement("div");
        const isUser = item.type === "user";
        bubble.className = "mohammed-assistant__message mohammed-assistant__message--" + (isUser ? "user" : "assistant");
        bubble.textContent = isUser ? item.text : answerText(item, language);
        messagesElement.appendChild(bubble);
        if (!isUser && item.entry?.links?.length) {
          const links = document.createElement("div");
          links.className = "mohammed-assistant__links";
          for (const itemLink of item.entry.links) {
            const link = document.createElement("a");
            const prefix = document.body.dataset.pathPrefix || "";
            link.className = "mohammed-assistant__link";
            const destination = linkDestination(itemLink.path);
            link.href = prefix + destination;
            link.textContent = destination !== itemLink.path ? linkLabel(itemLink.path) : itemLink[language] || linkLabel(destination);
            links.appendChild(link);
          }
          messagesElement.appendChild(links);
        }
      }
      suggestionsElement.hidden = history.length > 0;
      messagesElement.scrollTop = messagesElement.scrollHeight;
    }

    function render() {
      const language = locale();
      const strings = copy[language];
      widget.dir = language === "ar" ? "rtl" : "ltr";
      launcher.querySelector("[data-launcher-label]").textContent = strings.launcher;
      widget.querySelector("[data-title]").textContent = strings.title;
      widget.querySelector("[data-subtitle]").textContent = strings.subtitle;
      widget.querySelector("[data-privacy]").textContent = strings.privacy;
      widget.querySelector("[data-send]").textContent = strings.send;
      input.placeholder = strings.placeholder;
      launcher.setAttribute("aria-label", strings.launcher);
      widget.querySelector("[data-title]").setAttribute("aria-label", strings.title);
      panel.setAttribute("aria-label", strings.title + " — " + strings.subtitle);
      const minimize = widget.querySelector("[data-minimize]");
      minimize.textContent = minimized ? "□" : "−";
      minimize.setAttribute("aria-label", minimized ? strings.expand : strings.minimize);
      minimize.title = minimized ? strings.expand : strings.minimize;
      const close = widget.querySelector("[data-close]");
      close.textContent = "×";
      close.setAttribute("aria-label", strings.close);
      close.title = strings.close;
      if (!suggestionsElement.childElementCount) {
        const roleSuggestions = suggestions[role === "lawyer" ? "lawyer" : "client"][language];
        for (const question of roleSuggestions) {
          const button = document.createElement("button");
          button.className = "mohammed-assistant__suggestion";
          button.type = "button";
          button.textContent = question;
          button.addEventListener("click", () => ask(question));
          suggestionsElement.appendChild(button);
        }
      } else {
        const roleSuggestions = suggestions[role === "lawyer" ? "lawyer" : "client"][language];
        [...suggestionsElement.children].forEach((button, index) => { button.textContent = roleSuggestions[index]; });
      }
      panel.dataset.minimized = String(minimized);
      renderMessages();
    }

    function open() {
      greeted = true;
      panel.hidden = false;
      launcher.hidden = true;
      launcher.setAttribute("aria-expanded", "true");
      minimized = false;
      render();
      input.focus();
    }

    function close() {
      panel.hidden = true;
      launcher.hidden = false;
      launcher.setAttribute("aria-expanded", "false");
      minimized = false;
      panel.dataset.minimized = "false";
      launcher.focus();
    }

    function ask(question) {
      const value = String(question || "").trim().slice(0, 400);
      if (!value) return;
      greeted = true;
      history.push({ type: "user", text: value });
      history.push({ type: "answer", entry: findAnswer(value) });
      input.value = "";
      renderMessages();
      input.focus();
    }

    launcher.addEventListener("click", open);
    widget.querySelector("[data-close]").addEventListener("click", close);
    widget.querySelector("[data-minimize]").addEventListener("click", () => {
      minimized = !minimized;
      panel.dataset.minimized = String(minimized);
      render();
    });
    form.addEventListener("submit", (event) => { event.preventDefault(); ask(input.value); });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); form.requestSubmit(); }
    });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !panel.hidden) close(); });
    window.addEventListener("mowakal:languagechange", render);
    render();
  }

  window.MOWAKAL_ASSISTANT = { init };
})();
