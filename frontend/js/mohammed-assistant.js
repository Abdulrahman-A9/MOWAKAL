(function () {
  "use strict";

  const sharedKnowledge = [
    {
      id: "privacy",
      triggers: ["هل تحفظ المحادثة", "هل تقرأ بياناتي", "خصوصية محمد", "هل ترسلون بياناتي", "does this chat get saved", "can you read my case", "assistant privacy", "is my data sent"],
      keywords: ["خصوصية", "بيانات", "تحفظ", "تخزن", "محادثة", "مستند", "privacy", "data", "store", "save", "chat", "document"],
      answer: {
        ar: "محمد مساعد إرشادي مدمج في الصفحة؛ لا يرسل رسائلك إلى خدمة ذكاء اصطناعي خارجية، ولا يحفظ سجل المحادثة. ولا يقرأ طلباتك أو الرسائل أو الملفات. اكتب سؤالًا عامًا عن استخدام المنصة ولا تضع هنا تفاصيل قضية أو بيانات خاصة.",
        en: "Mohammed is a guidance assistant built into the page. It does not send your messages to an external AI service or save chat history, and it cannot read your requests, messages, or files. Ask general platform questions and do not include case details or private information."
      }
    },
    {
      id: "language",
      triggers: ["كيف أغير اللغة", "اللغة الإنجليزية", "تغيير لغة المنصة", "change the language", "switch to english", "english language"],
      keywords: ["اللغة", "إنجليزي", "عربي", "language", "english", "arabic", "translate"],
      answer: {
        ar: "استخدم زر اللغة في أعلى الصفحة للتبديل بين العربية والإنجليزية. يحفظ الموقع اختيارك في هذا المتصفح، ويتغير اتجاه الواجهة تلقائيًا.",
        en: "Use the language button in the page header to switch between Arabic and English. The site remembers your choice in this browser and changes the page direction automatically."
      }
    },
    {
      id: "sign-in",
      triggers: ["كيف أسجل الدخول", "لا يظهر اسمي", "لوحة حسابي", "sign in", "my name is missing", "open my dashboard"],
      keywords: ["دخول", "تسجيل", "اسم", "لوحة", "حساب", "sign in", "login", "name", "dashboard", "account"],
      answer: {
        ar: "سجّل الدخول بالبريد الإلكتروني وكلمة المرور المرتبطين بحسابك. ستظهر لك مساحة العميل أو المحامي حسب نوع الحساب. إذا رجعت إلى صفحة الدخول، تحقق من اتصال الخادم ثم سجّل الدخول مجددًا.",
        en: "Sign in with the email and password for your account. You will be taken to the client or lawyer workspace linked to your account. If you are sent back to sign-in, check the server connection and sign in again."
      },
      links: [{ path: "login.html", ar: "تسجيل الدخول", en: "Sign in" }]
    },
    {
      id: "legal-advice",
      triggers: ["أعطني رأيًا قانونيًا", "هل أكسب القضية", "ماذا أفعل في قضيتي", "هل يحق لي", "give me legal advice", "will i win my case", "what should i do in my case", "is it legal"],
      keywords: ["رأي قانوني", "قضيتي", "أكسب القضية", "هل يحق", "استشارة قانونية", "legal advice", "my case", "legal opinion", "is it legal"],
      answer: {
        ar: "أساعد في استخدام المنصة فقط، ولا أقيّم الوقائع أو أقدّم رأيًا قانونيًا شخصيًا أو أتوقع نتيجة قضية. لطلب مشورة تناسب حالتك، تواصل مع محامٍ مختص عبر قناة مهنية آمنة.",
        en: "I can help with using the platform, but I cannot assess facts, provide personal legal advice, or predict a case outcome. For advice tailored to your situation, speak with a qualified lawyer through a secure professional channel."
      },
      links: [{ path: "client/lawyers.html", ar: "ابحث عن محامٍ", en: "Find a lawyer" }]
    },
    {
      id: "assistant-capabilities",
      triggers: ["ماذا تستطيع أن تفعل", "كيف تساعدني", "ما الذي يمكنك فعله", "what can you do", "how can you help", "what can i ask"],
      keywords: ["مساعدة", "تستطيع", "تساعدني", "help", "can you", "ask"],
      answer: {
        ar: "أجيب عن خطوات استخدام المنصة، مثل إنشاء الطلبات ومتابعتها، المواعيد، الملف المهني، الخصوصية، والصفحات المتاحة لكل دور. اختر سؤالًا مقترحًا أو اسألني، ويمكنك بدء محادثة جديدة من رأس النافذة.",
        en: "I explain platform workflows such as creating and tracking requests, appointments, professional profiles, privacy, and pages available to each role. Choose a suggested question or ask me directly; you can start a new conversation from the panel header."
      }
    }
  ];

  const roleKnowledge = {
    client: [
      {
        id: "client-request-service",
        triggers: ["كيف أطلب خدمة", "كيف اطلب خدمة", "طلب خدمة قانونية", "submit a request", "request a legal service", "new service request"],
        keywords: ["الخدمات", "طلب", "إرسال", "نموذج", "service", "request", "submit", "form"],
        answer: {
          ar: "من لوحة العميل افتح «طلب خدمة جديدة»، واختر الخدمة، واكتب عنوانًا ووصفًا واضحًا. اختر محاميًا إذا أردت توجيه الطلب إليه مباشرة، ثم راجع الطلب وأرسله. ستجده بعد الإرسال في «طلباتي».",
          en: "In your client dashboard, open New service request, choose a service, and enter a clear title and description. Select a lawyer if you want to direct the request to that lawyer, review the details, and submit. You can find it under My requests."
        },
        links: [{ path: "client/new-request.html", ar: "طلب خدمة جديدة", en: "New service request" }, { path: "client/requests.html", ar: "طلباتي", en: "My requests" }]
      },
      {
        id: "client-find-lawyer",
        triggers: ["كيف أجد محامي", "كيف ابحث عن محامي", "أبحث عن محامي", "كيف أختار محامي", "how do i choose a lawyer", "find a lawyer", "search for a lawyer", "lawyer directory"],
        keywords: ["محامي", "المحامين", "دليل", "بحث", "تخصص", "مدينة", "lawyer", "lawyers", "directory", "search", "practice area", "city"],
        answer: {
          ar: "من «دليل المحامين» ابحث بالاسم أو التخصص واستخدم فلتر المدينة. افتح الملف المهني لقراءة الخبرة ومجالات الخدمة والأتعاب والمواعيد، ثم ابدأ طلبًا مرتبطًا بالمحامي الذي اخترته.",
          en: "In the Lawyer directory, search by name or practice area and filter by city. Open a professional profile to review experience, services, fees, and availability, then start a request linked to the lawyer you choose."
        },
        links: [{ path: "client/lawyers.html", ar: "استعراض المحامين", en: "Browse lawyers" }]
      },
      {
        id: "client-verified-lawyer",
        triggers: ["كيف أعرف أن المحامي موثق", "توثيق المحامي", "هل المحامي معتمد", "is this lawyer verified", "lawyer verification", "verified lawyer"],
        keywords: ["موثق", "توثيق", "اعتماد", "رخصة", "verified", "verification", "licence", "license"],
        answer: {
          ar: "تحقق من شارة التوثيق في دليل المحامين والملف المهني. التوثيق يثبت مراجعة بيانات الترخيص في المنصة، ولا يمثل ضمانًا لنتيجة العمل أو توصية قانونية.",
          en: "Look for the verification badge in the lawyer directory and professional profile. Verification means the platform reviewed licence information; it does not guarantee an outcome or replace your own assessment."
        },
        links: [{ path: "client/lawyers.html", ar: "دليل المحامين", en: "Lawyer directory" }]
      },
      {
        id: "client-track-request",
        triggers: ["كيف أتابع طلبي", "حالة طلبي", "أين طلبي", "track my request", "request status", "where is my request"],
        keywords: ["متابعة", "حالة", "طلباتي", "track", "status", "requests"],
        answer: {
          ar: "افتح «طلباتي» ثم اختر الطلب لمراجعة حالته وتحديثاته. إذا أرسلته للتو ولم يظهر، حدّث الصفحة وتأكد أنك دخلت بالحساب نفسه الذي أرسل الطلب.",
          en: "Open My requests and select a request to review its status and updates. If you submitted it moments ago and it is missing, refresh the page and confirm you are using the same account that sent it."
        },
        links: [{ path: "client/requests.html", ar: "فتح طلباتي", en: "Open My requests" }]
      },
      {
        id: "client-request-status",
        triggers: ["ماذا تعني حالة الطلب", "بانتظار المحامي", "قيد المراجعة", "what does request status mean", "waiting for lawyer", "under review status"],
        keywords: ["حالة الطلب", "بانتظار المحامي", "قيد المراجعة", "مقبول", "قيد التنفيذ", "مرفوض", "request status", "waiting lawyer", "under review", "in progress"],
        answer: {
          ar: "«بانتظار المحامي» تعني أن الطلب المسند ينتظر إجراء المحامي، و«قيد المراجعة» تعني أنه قيد النظر. بعد القبول قد ينتقل إلى «قيد التنفيذ»، ثم «مكتمل» عند إنهائه. «مرفوض» تعني أن المحامي لم يقبل الطلب. راجع صفحة الطلب لمعرفة آخر تحديث.",
          en: "Waiting for lawyer means the assigned lawyer needs to act. Under review means the request is being considered. After acceptance it can move to In progress, then Completed when finished. Rejected means the lawyer did not accept it. Open the request for its latest update."
        },
        links: [{ path: "client/requests.html", ar: "عرض الطلبات", en: "View requests" }]
      },
      {
        id: "client-consultation",
        triggers: ["كيف أطلب استشارة", "حجز استشارة", "طلب استشارة قانونية", "book a consultation", "request a consultation", "consultation appointment"],
        keywords: ["استشارة", "استشارات", "حجز", "consultation", "book", "appointment"],
        answer: {
          ar: "اختر «استشارة قانونية» من الخدمات أو ابدأ الطلب من ملف محامٍ. اشرح موضوعك باختصار، واختر المحامي إذا كنت تريد توجيه الطلب إليه. تابع الرد من «استشاراتي» أو تفاصيل الطلب.",
          en: "Choose Legal consultation from Services or start a request from a lawyer’s profile. Briefly describe the topic and select the lawyer if you want to direct the request to them. Follow replies in My consultations or the request details."
        },
        links: [{ path: "client/services.html", ar: "الخدمات القانونية", en: "Legal services" }, { path: "client/consultations.html", ar: "استشاراتي", en: "My consultations" }]
      },
      {
        id: "client-schedule-appointment",
        triggers: ["كيف أحدد موعد", "اقتراح موعد", "موعد بعد إرسال الطلب", "كيف أقترح موعد", "how do i propose an appointment", "suggest an appointment", "set an appointment", "propose a time"],
        keywords: ["موعد", "تاريخ", "وقت", "جدولة", "اقتراح", "appointment", "date", "time", "schedule"],
        answer: {
          ar: "يمكنك اقتراح موعد من نموذج طلب الخدمة باختيار محامٍ وإدخال التاريخ والوقت معًا، أو من صفحة «استشاراتي» للطلب المرتبط بمحامٍ. يجب أن يكون الموعد في المستقبل. يظهر الموعد بعد حفظه ضمن المواعيد المرتبطة بالطلب.",
          en: "You can propose a time in the service request by selecting a lawyer and entering both a future date and time, or from My consultations for a request already linked to a lawyer. The appointment appears after it is saved to that request."
        },
        links: [{ path: "client/new-request.html", ar: "إنشاء طلب", en: "Create a request" }, { path: "client/consultations.html", ar: "استشاراتي", en: "My consultations" }]
      },
      {
        id: "client-appointments",
        triggers: ["أين أجد مواعيدي", "الموعد لا يظهر", "عرض المواعيد", "where are my appointments", "appointment is missing", "view appointments"],
        keywords: ["مواعيدي", "الموعد", "تقويم", "جلسة", "appointments", "calendar", "missing appointment", "meeting"],
        answer: {
          ar: "تظهر المواعيد المحفوظة في «المواعيد» بلوحة العميل، ويظهر الموعد المرتبط بمحامٍ في تقويمه. إذا لم يظهر، افتح الاستشارة وتأكد أن اقتراح الموعد أُرسل بنجاح وأن الطلب مرتبط بالمحامي المقصود.",
          en: "Saved appointments appear under Appointments in your client dashboard, and an appointment linked to a lawyer appears in that lawyer’s calendar. If it is missing, open the consultation and confirm the proposal was submitted successfully and the request is linked to the intended lawyer."
        },
        links: [{ path: "client/appointments.html", ar: "مواعيدي", en: "My appointments" }]
      },
      {
        id: "client-messages",
        triggers: ["كيف أرسل رسالة للمحامي", "لا تظهر الرسائل", "محادثة مع المحامي", "message my lawyer", "messages are missing", "chat with my lawyer"],
        keywords: ["رسائل", "محادثة", "محامي", "تواصل", "messages", "conversation", "lawyer", "contact", "chat"],
        answer: {
          ar: "افتح «الرسائل» من لوحة العميل. ترتبط المحادثة بطلب أُسند إلى محامٍ؛ إذا لم تظهر محادثة، تحقق من وجود طلب مرتبط بمحامٍ في حسابك.",
          en: "Open Messages in your client dashboard. Conversations are linked to requests assigned to a lawyer. If no conversation appears, check that your account has a request linked to a lawyer."
        },
        links: [{ path: "client/messages.html", ar: "فتح الرسائل", en: "Open Messages" }]
      },
      {
        id: "client-documents",
        triggers: ["كيف أرفع مستند", "أين مستنداتي", "إرفاق ملف", "upload a document", "my documents", "attach a file"],
        keywords: ["مستند", "مرفق", "رفع ملف", "وثيقة", "documents", "upload", "attachment", "file"],
        answer: {
          ar: "رفع الملفات الحساسة وتخزينها الآمن غير متصلين حاليًا، لذلك لا ترفق مستندات القضية في المحادثة أو في مكان غير مخصص. أرسلها للمحامي فقط عبر قناة آمنة إذا كانت متاحة خارج المنصة.",
          en: "Secure upload and storage for sensitive files are not connected yet. Do not paste case documents into this chat or upload them in an unintended place. Share them with your lawyer only through a secure channel if one is available outside the platform."
        },
        links: [{ path: "client/documents.html", ar: "صفحة المستندات", en: "Documents" }]
      },
      {
        id: "client-payments",
        triggers: ["كيف أدفع", "أين الفاتورة", "طريقة الدفع", "how do i pay", "where is my invoice", "payment method"],
        keywords: ["دفع", "مدفوعات", "فاتورة", "سداد", "payment", "invoice", "billing", "pay"],
        answer: {
          ar: "بوابة الدفع وسجل الفواتير غير متصلين حاليًا، فلا تعرض المنصة عملية دفع أو فاتورة فعلية. راجع الأتعاب الموضحة في ملف المحامي أو الخدمة واتفق معه على التفاصيل قبل بدء العمل.",
          en: "A payment gateway and invoice ledger are not connected, so the platform cannot show an actual payment or invoice. Review the fees on the lawyer’s profile or service page and agree on the details before work begins."
        },
        links: [{ path: "client/payments.html", ar: "المدفوعات", en: "Payments" }]
      },
      {
        id: "client-profile",
        triggers: ["كيف أعدل بياناتي", "تغيير رقم الجوال", "تعديل الملف الشخصي", "edit my account", "change my phone number", "update my profile"],
        keywords: ["بياناتي", "الملف الشخصي", "رقم الجوال", "حسابي", "profile", "phone", "account details"],
        answer: {
          ar: "افتح «الملف الشخصي» من لوحة العميل لمراجعة بيانات الحساب. لا تكتب رقم الهوية أو بيانات الدخول داخل محادثة محمد.",
          en: "Open Profile in your client dashboard to review your account details. Do not enter an identity number or sign-in credentials in this chat."
        },
        links: [{ path: "client/profile.html", ar: "الملف الشخصي", en: "Profile" }]
      },
      {
        id: "client-search-city",
        triggers: ["كيف أفلتر حسب المدينة", "مدينة حائل", "ابحث في مدينة", "filter lawyers by city", "find a lawyer in hail", "city filter"],
        keywords: ["مدينة", "المدينة", "حائل", "فلتر", "تصفية", "city", "filter", "hail"],
        answer: {
          ar: "افتح دليل المحامين واستخدم حقل المدينة لتصفية النتائج، أو اكتب اسم المدينة في البحث. إذا لم يظهر محامٍ في مدينة معينة، وسّع البحث إلى تخصص أو مدينة قريبة.",
          en: "Open the Lawyer directory and use the city filter, or enter a city name in search. If no lawyer appears in a city, broaden the search by practice area or a nearby city."
        },
        links: [{ path: "client/lawyers.html", ar: "دليل المحامين", en: "Lawyer directory" }]
      },
      {
        id: "client-fees",
        triggers: ["كم سعر الخدمة", "كم أتعاب المحامي", "رسوم الاستشارة", "service price", "lawyer fees", "consultation fee", "how much does it cost"],
        keywords: ["سعر", "أسعار", "أتعاب", "رسوم", "تكلفة", "price", "prices", "fees", "cost", "sar"],
        answer: {
          ar: "تختلف الأتعاب بحسب الخدمة ونطاق العمل. راجع السعر الاسترشادي الظاهر في ملف المحامي إن وُجد، واطلب توضيح ما يشمله قبل الاتفاق؛ لا تنفذ المنصة تحصيلًا إلكترونيًا حاليًا.",
          en: "Fees depend on the service and its scope. Review any indicative fee shown on the lawyer’s profile and ask what it includes before agreeing. The platform does not currently process online payments."
        },
        links: [{ path: "client/lawyers.html", ar: "مقارنة ملفات المحامين", en: "Compare lawyer profiles" }]
      }
    ],
    lawyer: [
      {
        id: "lawyer-onboarding",
        triggers: ["كيف أنضم كمحامي", "تسجيل محامي", "أنا محامي جديد", "join as a lawyer", "lawyer registration", "become a lawyer"],
        keywords: ["انضمام", "محامي", "تسجيل", "توثيق", "رخصة", "join", "lawyer", "register", "verification", "licence", "license"],
        answer: {
          ar: "أنشئ حسابًا بدور «محامٍ»، وأكمل بيانات الرخصة والتخصص والخبرة. بعد الدخول حدّث الملف المهني والنبذة ومجالات الخدمة. يبقى الملف غير ظاهر للعملاء إلى أن يُعتمد التوثيق.",
          en: "Create an account with the Lawyer role and complete your licence, practice area, and experience details. After signing in, update your professional profile, bio, and services. Your profile is not shown to clients until verification is approved."
        },
        links: [{ path: "register.html", ar: "إنشاء حساب محامٍ", en: "Create a lawyer account" }, { path: "lawyer/profile.html", ar: "الملف المهني", en: "Professional profile" }]
      },
      {
        id: "lawyer-verification",
        triggers: ["كيف أوثق حساب المحامي", "كيف أعتمد ملفي", "حالة توثيقي", "لم يظهر ملفي للعملاء", "how do i get my profile verified", "how do i get verified", "lawyer verification status", "verify my licence", "profile not visible"],
        keywords: ["توثيق", "اعتماد", "رخصة", "مراجعة", "verification", "approved", "licence", "license", "visible"],
        answer: {
          ar: "أكمل بيانات الرخصة في الملف المهني وانتظر مراجعتها من جهة التوثيق. لن يظهر ملفك في دليل المحامين قبل الاعتماد. إذا غيّرت رقم الرخصة، فقد يعود الملف إلى المراجعة.",
          en: "Complete your licence details in Professional profile and wait for the verification team to review them. Your profile will not appear in the lawyer directory before approval. Changing the licence number may send the profile back for review."
        },
        links: [{ path: "lawyer/profile.html", ar: "الملف المهني", en: "Professional profile" }]
      },
      {
        id: "lawyer-profile",
        triggers: ["تعديل الملف المهني", "كيف أضيف نبذة", "مجالات الخدمة", "edit my professional profile", "update my lawyer profile", "add practice areas"],
        keywords: ["الملف المهني", "نبذة", "مجالات", "الخبرة", "الرخصة", "الأتعاب", "profile", "bio", "practice areas", "experience", "licence", "license", "fees"],
        answer: {
          ar: "افتح «الملف المهني» لتعديل الاسم المهني والتخصص والرخصة والخبرة والمدينة والأتعاب والتوافر. أضف نبذة ومجالات خدمة واضحة ثم احفظ. راجع المعاينة، وقد تحتاج بعض تعديلات الرخصة إلى اعتماد جديد.",
          en: "Open Professional profile to edit your professional name, practice area, licence, experience, city, fees, and availability. Add a clear bio and practice areas, save, and check the preview. Licence changes may require renewed approval."
        },
        links: [{ path: "lawyer/profile.html", ar: "فتح الملف المهني", en: "Open Professional profile" }]
      },
      {
        id: "lawyer-requests",
        triggers: ["كيف أراجع الطلبات الجديدة", "كيف أراجع طلبًا مسندًا", "طلباتي الجديدة", "قبول طلب جديد", "how do i review an assigned request", "review new requests", "new requests", "accept a new request", "manage client requests"],
        keywords: ["طلبات جديدة", "الطلبات", "قبول طلب", "طلبات العملاء", "review requests", "new request", "accept request", "client requests"],
        answer: {
          ar: "افتح «الطلبات» في لوحة المحامي. ستظهر الطلبات المسندة إلى حسابك فقط. اختر الطلب لمراجعة المعلومات التي شاركها العميل واتخاذ الإجراء المتاح.",
          en: "Open Requests in your lawyer dashboard. Only requests assigned to your account appear there. Select a request to review the information the client shared and choose an available action."
        },
        links: [{ path: "lawyer/requests.html", ar: "فتح الطلبات", en: "Open Requests" }]
      },
      {
        id: "lawyer-request-status",
        triggers: ["كيف أقبل الطلب", "رفض الطلب", "تغيير حالة الطلب", "accept a request", "reject a request", "change request status"],
        keywords: ["قبول", "رفض", "قيد المراجعة", "قيد التنفيذ", "حالة الطلب", "accept", "reject", "under review", "in progress", "status"],
        answer: {
          ar: "من تفاصيل الطلب اختر الإجراء المتاح. الطلب المنتظر يمكن قبوله أو وضعه قيد المراجعة أو رفضه. بعد القبول ينتقل إلى التنفيذ، ثم يمكنك إكماله عند انتهاء العمل. لا يمكنك تعديل طلب غير مسند إلى حسابك.",
          en: "Choose an available action from request details. A waiting request can be accepted, put under review, or rejected. After acceptance it can move to in progress, then be completed when the work is finished. You cannot change a request that is not assigned to your account."
        },
        links: [{ path: "lawyer/requests.html", ar: "عرض الطلبات", en: "View requests" }]
      },
      {
        id: "lawyer-calendar",
        triggers: ["أين أجد مواعيدي", "تقويم المحامي", "موعد العميل لا يظهر", "لماذا لا يظهر الموعد", "why is an appointment missing", "where is my calendar", "lawyer calendar", "client appointment missing"],
        keywords: ["مواعيد", "تقويم", "جلسة", "موعد", "calendar", "appointments", "session", "meeting"],
        answer: {
          ar: "افتح «التقويم» من لوحة المحامي. تظهر فيه المواعيد المحفوظة والمرتبطة بطلب مسند إليك. إذا لم يظهر موعد، تحقق من أن العميل أرسل اقتراحًا محفوظًا وأن الطلب مرتبط بحسابك؛ مجرد كتابة تاريخ في ملاحظة لا تنشئ موعدًا.",
          en: "Open Calendar in your lawyer dashboard. It shows saved appointments linked to requests assigned to you. If a time is missing, confirm the client submitted a saved proposal and the request is linked to your account; a date mentioned in a note does not create an appointment."
        },
        links: [{ path: "lawyer/calendar.html", ar: "فتح التقويم", en: "Open Calendar" }]
      },
      {
        id: "lawyer-consultations",
        triggers: ["كيف أتابع الاستشارات", "استشاراتي كمحامي", "موعد الاستشارة", "manage consultations", "my consultations as a lawyer", "consultation appointment"],
        keywords: ["استشارات", "استشارة", "موعد", "consultations", "consultation", "appointment"],
        answer: {
          ar: "افتح «الاستشارات» لمراجعة طلبات الاستشارة المسندة إليك ومواعيدها. إذا كان الموعد ضمن طلب، افتح تفاصيل الطلب لمراجعة السياق. لا تظهر هنا استشارات غير مرتبطة بحسابك.",
          en: "Open Consultations to review consultation requests assigned to you and their appointments. If a time belongs to a request, open its details for context. Consultations not linked to your account are not shown here."
        },
        links: [{ path: "lawyer/consultations.html", ar: "الاستشارات", en: "Consultations" }]
      },
      {
        id: "lawyer-clients",
        triggers: ["أين أجد العملاء", "من هم عملائي", "عميل غير ظاهر", "من يظهر في قائمة عملائي", "who appears in my client list", "where are my clients", "who are my clients", "client not listed"],
        keywords: ["العملاء", "عميل", "مرتبط", "clients", "client", "assigned"],
        answer: {
          ar: "تعرض صفحة «العملاء» العملاء المرتبطين بالطلبات المسندة إلى حسابك. لا تعرض بيانات مستخدمين آخرين أو طلبات محامين آخرين.",
          en: "The Clients page lists clients linked to requests assigned to your account. It does not show other users or another lawyer’s requests."
        },
        links: [{ path: "lawyer/clients.html", ar: "فتح العملاء", en: "Open Clients" }]
      },
      {
        id: "lawyer-messages",
        triggers: ["كيف أراسل العميل", "الرسائل لا تظهر للمحامي", "محادثة مع العميل", "message a client", "lawyer messages missing", "chat with a client"],
        keywords: ["رسائل", "محادثة", "العميل", "تواصل", "messages", "conversation", "client", "contact", "chat"],
        answer: {
          ar: "افتح «الرسائل» لعرض المحادثات المرتبطة بطلبات مسندة إليك. استخدم المحادثة الخاصة بالطلب للتواصل المهني، ولا تنقل بيانات العميل إلى قنوات غير آمنة.",
          en: "Open Messages to view conversations linked to requests assigned to you. Use the request conversation for professional communication and do not move client data to insecure channels."
        },
        links: [{ path: "lawyer/messages.html", ar: "فتح الرسائل", en: "Open Messages" }]
      },
      {
        id: "lawyer-documents",
        triggers: ["كيف أرفع مستند للعميل", "أين ملفات القضية", "المستندات في لوحة المحامي", "upload a client document", "case files", "lawyer documents"],
        keywords: ["مستند", "ملف", "وثيقة", "documents", "file", "upload", "case files"],
        answer: {
          ar: "تخزين المستندات ورفعها الآمن غير متصلين حاليًا؛ صفحة المستندات لا تستقبل ملفات القضية. لا تضع مستندات العميل في محادثة محمد، واستخدم فقط قناة آمنة معتمدة عند توفرها.",
          en: "Secure document storage and upload are not connected yet, so the Documents page does not accept case files. Do not put client documents in Mohammed’s chat; use an approved secure channel if one is available."
        },
        links: [{ path: "lawyer/documents.html", ar: "المستندات", en: "Documents" }]
      },
      {
        id: "lawyer-billing",
        triggers: ["كيف أرسل فاتورة", "الأتعاب والفواتير", "سجل المدفوعات", "send an invoice", "billing and fees", "payment records"],
        keywords: ["فاتورة", "أتعاب", "مدفوعات", "تحصيل", "invoice", "billing", "fees", "payments"],
        answer: {
          ar: "إصدار الفواتير والتحصيل الإلكتروني غير متصلين حاليًا. صفحة الأتعاب لا تسجل فاتورة أو دفعة فعلية؛ اتفق مع العميل على نطاق العمل والأتعاب بوضوح عبر القناة المهنية المناسبة.",
          en: "Invoicing and online payment collection are not connected. The Billing page does not record an actual invoice or payment; agree on the work scope and fees clearly through an appropriate professional channel."
        },
        links: [{ path: "lawyer/billing.html", ar: "الأتعاب والفواتير", en: "Billing" }]
      },
      {
        id: "lawyer-reviews",
        triggers: ["أين تقييماتي", "كيف أرى تقييم العميل", "صفحة التقييمات للمحامي", "where are my reviews", "view client reviews", "lawyer reviews"],
        keywords: ["تقييمات", "تقييم", "مراجعات", "reviews", "rating", "feedback"],
        answer: {
          ar: "تخزين التقييمات وعرضها غير متصلين حاليًا، لذلك قد لا تظهر سجلات في صفحة التقييمات. لا يوجد إجراء لإضافة تقييم مصطنع.",
          en: "Review storage and display are not connected yet, so the Reviews page may have no records. There is no action for adding a fabricated review."
        },
        links: [{ path: "lawyer/reviews.html", ar: "التقييمات", en: "Reviews" }]
      },
      {
        id: "lawyer-unavailable-features",
        triggers: ["ما الخدمات غير المتاحة", "ما الذي لا يعمل في لوحة المحامي", "هل الفواتير والمستندات تعمل", "which features are unavailable", "what is not available in the lawyer dashboard", "are documents and invoices available"],
        keywords: ["غير متاحة", "غير متصل", "مستندات", "فواتير", "تقييمات", "unavailable", "not connected", "documents", "invoices", "reviews"],
        answer: {
          ar: "في الوضع المتصل، رفع المستندات وتخزينها، الفوترة والتحصيل الإلكتروني، وسجل التقييمات غير متاحة بعد. لا تسجل المنصة ملفات أو مبالغ فعلية عبر هذه الصفحات. الطلبات والمحادثات والمواعيد والملف المهني متاحة عبر حسابك.",
          en: "In the connected workspace, document upload and storage, invoicing and online collection, and review records are not available yet. These pages do not store actual files or payments. Requests, conversations, appointments, and your professional profile are available through your account."
        },
        links: [{ path: "lawyer/documents.html", ar: "المستندات", en: "Documents" }, { path: "lawyer/billing.html", ar: "الأتعاب والفواتير", en: "Billing" }]
      },
      {
        id: "lawyer-cases",
        triggers: ["هل القضايا سجل محكمة", "أين رقم القضية", "القضايا في لوحة المحامي", "are these official court cases", "court case number", "lawyer cases page"],
        keywords: ["القضايا", "رقم القضية", "محكمة", "رسمي", "cases", "court", "case number", "official"],
        answer: {
          ar: "صفحة «القضايا» تلخص طلبات الخدمات المرتبطة بالعمل، ولا تمثل سجلًا رسميًا في نظام المحاكم ولا تنشئ رقم قضية قضائيًا.",
          en: "The Cases page summarizes service requests linked to your work. It is not an official court-system record and does not create a court case number."
        },
        links: [{ path: "lawyer/cases.html", ar: "ملفات العمل", en: "Work files" }]
      },
      {
        id: "lawyer-availability",
        triggers: ["كيف أغير مواعيدي المتاحة", "تعديل التوفر", "تغيير أتعاب الاستشارة", "change my availability", "update my consultation fee", "edit availability"],
        keywords: ["التوفر", "المواعيد المتاحة", "الأتعاب", "availability", "consultation fee", "fees"],
        answer: {
          ar: "حدّث خانة التوافر والأتعاب من «الملف المهني» ثم احفظ التعديلات. هذه المعلومات تظهر للعميل كبيانات الملف، ولا تعني أن هناك موعدًا محجوزًا في التقويم.",
          en: "Update availability and fees in Professional profile and save. These values appear as profile information; they do not create a booked calendar appointment."
        },
        links: [{ path: "lawyer/profile.html", ar: "الملف المهني", en: "Professional profile" }]
      },
      {
        id: "lawyer-privacy",
        triggers: ["هل يرى الادمن محادثاتي", "خصوصية طلبات العميل", "من يرى بيانات العميل", "can admins read my client chats", "client privacy", "who can see client data"],
        keywords: ["خصوصية", "مدير المنصة", "الادمن", "بيانات العميل", "privacy", "admin", "client data", "private"],
        answer: {
          ar: "تُعرض لك الطلبات والعملاء المرتبطون بحسابك فقط، ويعمل مدير المنصة بصلاحيات تشغيلية محدودة. لا تستخدم محمد لمراجعة معلومات قضية؛ لا يستطيع قراءة بيانات المنصة الخاصة.",
          en: "You see only requests and clients linked to your account, while platform administrators have limited operational access. Do not use Mohammed to review case information; it cannot read private platform data."
        }
      }
    ]
  };
  const suggestions = {
    client: {
      ar: ["كيف أطلب خدمة قانونية؟", "كيف أختار محاميًا؟", "ما معنى حالة طلبي؟", "كيف أقترح موعدًا؟", "أين أجد الرسائل؟", "كيف تُحفظ خصوصيتي؟"],
      en: ["How do I request a legal service?", "How do I choose a lawyer?", "What does my request status mean?", "How do I propose an appointment?", "Where are my messages?", "How is my privacy protected?"]
    },
    lawyer: {
      ar: ["كيف أراجع طلبًا مسندًا؟", "كيف أغيّر حالة الطلب؟", "كيف أعتمد ملفي؟", "لماذا لا يظهر الموعد؟", "من يظهر في قائمة عملائي؟", "ما الخدمات غير المتاحة؟"],
      en: ["How do I review an assigned request?", "How do I change a request status?", "How do I get my profile verified?", "Why is an appointment missing?", "Who appears in my client list?", "Which features are unavailable?"]
    }
  };

  const fallback = {
    client: {
      ar: "ما وجدت إجابة موثوقة. أقدر أساعدك في طلبات العميل والمحامين والخدمات والمواعيد والرسائل. إذا كان سؤالك عن قضيتك نفسها، فتواصل مع محامٍ مختص. لا تكتب تفاصيل القضية أو مستنداتها هنا.",
      en: "I couldn’t find a reliable answer. I can help with client requests, lawyers, services, appointments, and messages. For advice about your case, contact a qualified lawyer. Please do not share case details or documents here."
    },
    lawyer: {
      ar: "ما وجدت إجابة موثوقة. أقدر أساعدك في الطلبات المسندة، الملف المهني، التوثيق، التقويم، والعملاء والرسائل. لا أقرأ سجلات العملاء، ولا أقدّم رأيًا قانونيًا عن ملف بعينه.",
      en: "I couldn’t find a reliable answer. I can help with assigned requests, your professional profile, verification, calendar, clients, and messages. I cannot read client records or provide legal advice about a specific matter."
    }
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

  function findAnswer(question, audience) {
    const query = normalize(question);
    if (query.length < 3) return null;
    let best = null;
    let bestScore = 0;
    const entries = [...sharedKnowledge, ...(roleKnowledge[audience] || roleKnowledge.client)];
    for (const item of entries) {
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
    const accountRole = document.body.dataset.role;
    const storedRole = window.MOWAKAL_API?.user?.role;
    const role = ["client", "lawyer"].includes(accountRole) ? accountRole : ["client", "lawyer"].includes(storedRole) ? storedRole : "client";
    const page = document.body.dataset.page;
    if (!(["client", "lawyer"].includes(role) || ["home", "lawyers", "lawyer-profile", "services", "service-request"].includes(page))) return;

    const widget = document.createElement("div");
    widget.className = "mohammed-assistant";
    widget.dataset.mohammedAssistant = "";
    widget.dataset.noAutoTranslate = "";
    widget.innerHTML = '<button class="mohammed-assistant__launcher" type="button" data-launcher aria-haspopup="dialog" aria-expanded="false"><span class="mohammed-assistant__spark" aria-hidden="true">✦</span><span data-launcher-label></span></button>' +
      '<section class="mohammed-assistant__panel" data-panel role="dialog" aria-modal="false" aria-labelledby="mohammed-assistant-title" hidden><header class="mohammed-assistant__header"><span class="mohammed-assistant__mark" aria-hidden="true">✦</span><span class="mohammed-assistant__identity"><strong id="mohammed-assistant-title" data-title></strong><small data-subtitle></small></span><button class="mohammed-assistant__new-conversation" type="button" data-new-conversation></button><span class="mohammed-assistant__controls"><button class="mohammed-assistant__control" type="button" data-minimize></button><button class="mohammed-assistant__control" type="button" data-close></button></span></header><div class="mohammed-assistant__body"><div class="mohammed-assistant__messages" data-messages role="log" aria-live="polite" aria-relevant="additions text"></div><div class="mohammed-assistant__suggestions" data-suggestions></div><form class="mohammed-assistant__form" data-form><textarea class="mohammed-assistant__input" data-input rows="1" maxlength="400"></textarea><button class="mohammed-assistant__send" type="submit" data-send></button></form></div></section>';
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
        launcher: "مساعدك محمد", title: "محمد", clientSubtitle: "مساعد العميل", lawyerSubtitle: "مساعد المحامي",
        clientGreeting: "أهلًا، أنا محمد مساعدك في مساحة العميل. كيف أقدر أساعدك؟", lawyerGreeting: "أهلًا، أنا محمد مساعدك في مساحة المحامي. كيف أقدر أساعدك؟",
        newConversation: "↻ جديد", newConversationLabel: "محادثة جديدة",
        placeholder: "اكتب سؤالك هنا...", send: "إرسال", close: "إغلاق المساعد", minimize: "تصغير المساعد", expand: "توسيع المساعد",
        lawyerLink: "استعراض المحامين", servicesLink: "الخدمات القانونية", requestLink: "طلباتي", profileLink: "الملف المهني", appointmentsLink: "المواعيد"
      },
      en: {
        launcher: "Ask Mohammed", title: "Mohammed", clientSubtitle: "Client assistant", lawyerSubtitle: "Lawyer assistant",
        clientGreeting: "Hi, I’m Mohammed, your client workspace assistant. How can I help?", lawyerGreeting: "Hi, I’m Mohammed, your lawyer workspace assistant. How can I help?",
        newConversation: "↻ New", newConversationLabel: "New conversation",
        placeholder: "Ask a question...", send: "Send", close: "Close assistant", minimize: "Minimize assistant", expand: "Expand assistant",
        lawyerLink: "Browse lawyers", servicesLink: "Legal services", requestLink: "My requests", profileLink: "Professional profile", appointmentsLink: "Appointments"
      }
    };

    function linkLabel(path) {
      const generalLabels = {
        "client/lawyers.html": ["Browse lawyers", "استعراض المحامين"],
        "client/services.html": ["Legal services", "الخدمات القانونية"],
        "client/new-request.html": ["New request", "طلب جديد"],
        "client/consultations.html": ["My consultations", "استشاراتي"],
        "client/profile.html": ["Profile", "الملف الشخصي"],
        "client/documents.html": ["Documents", "المستندات"],
        "client/payments.html": ["Payments", "المدفوعات"],
        "client/reviews.html": ["Reviews", "التقييمات"],
        "client/cases.html": ["Work files", "ملفات العمل"]
      };
      if (generalLabels[path]) return generalLabels[path][locale() === "en" ? 0 : 1];
      if (role === "lawyer") {
        const lawyerLabels = {
          "client/requests.html": ["Requests", "الطلبات"], "lawyer/requests.html": ["Requests", "الطلبات"],
          "client/appointments.html": ["Calendar", "التقويم"], "lawyer/calendar.html": ["Calendar", "التقويم"],
          "client/messages.html": ["Messages", "الرسائل"], "lawyer/messages.html": ["Messages", "الرسائل"],
          "lawyer/consultations.html": ["Consultations", "الاستشارات"], "lawyer/clients.html": ["Clients", "العملاء"],
          "lawyer/documents.html": ["Documents", "المستندات"], "lawyer/billing.html": ["Billing", "الأتعاب والفواتير"],
          "lawyer/reviews.html": ["Reviews", "التقييمات"], "lawyer/cases.html": ["Work files", "ملفات العمل"]
        };
        if (lawyerLabels[path]) return lawyerLabels[path][locale() === "en" ? 0 : 1];
      }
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
        if (path === "client/consultations.html") return "lawyer/consultations.html";
        if (path === "client/clients.html") return "lawyer/clients.html";
        if (path === "client/documents.html") return "lawyer/documents.html";
        if (path === "client/payments.html") return "lawyer/billing.html";
        if (path === "client/reviews.html") return "lawyer/reviews.html";
        if (path === "client/cases.html") return "lawyer/cases.html";
      }
      return path;
    }

    function answerText(item, language) {
      if (item.type === "greeting") return role === "lawyer" ? copy[language].lawyerGreeting : copy[language].clientGreeting;
      return item.entry ? item.entry.answer[language] : fallback[role][language];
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
      widget.querySelector("[data-subtitle]").textContent = role === "lawyer" ? strings.lawyerSubtitle : strings.clientSubtitle;
      widget.querySelector("[data-send]").textContent = strings.send;
      input.placeholder = strings.placeholder;
      launcher.setAttribute("aria-label", strings.launcher);
      widget.querySelector("[data-title]").setAttribute("aria-label", strings.title);
      const subtitle = role === "lawyer" ? strings.lawyerSubtitle : strings.clientSubtitle;
      panel.setAttribute("aria-label", strings.title + " — " + subtitle);
      const newConversation = widget.querySelector("[data-new-conversation]");
      newConversation.textContent = strings.newConversation;
      newConversation.setAttribute("aria-label", strings.newConversationLabel);
      newConversation.title = strings.newConversationLabel;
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

    function startNewConversation() {
      history.length = 0;
      greeted = true;
      input.value = "";
      minimized = false;
      panel.hidden = false;
      panel.dataset.minimized = "false";
      launcher.hidden = true;
      launcher.setAttribute("aria-expanded", "true");
      render();
      input.focus();
    }

    function ask(question) {
      const value = String(question || "").trim().slice(0, 400);
      if (!value) return;
      greeted = true;
      history.push({ type: "user", text: value });
      history.push({ type: "answer", entry: findAnswer(value, role) });
      input.value = "";
      renderMessages();
      input.focus();
    }

    launcher.addEventListener("click", open);
    widget.querySelector("[data-close]").addEventListener("click", close);
    widget.querySelector("[data-new-conversation]").addEventListener("click", startNewConversation);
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
