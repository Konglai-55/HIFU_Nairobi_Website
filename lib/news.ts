export type NewsBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'image'; src: string; alt: string; caption: string }

export type NewsArticle = {
  kind: 'article' | 'video' | 'external'
  slug: string
  title: string
  excerpt: string
  author: string
  date: string
  archived?: boolean
  category: string
  image: string
  imageAlt: string
  imageCaption: string
  body: NewsBlock[]
  videoId?: string
  externalUrl?: string
  sourceLabel?: string
}

const articles: NewsArticle[] = [
  {
    kind: 'article',
    slug: 'how-non-invasive-ultrasound-technology-offers-new-hope-for-women-with-fibroids',
    title: 'How Non-Invasive Ultrasound Technology Offers New Hope for Women with Fibroids',
    excerpt:
      'A revolutionary shift in fibroid treatment is gaining momentum as High-Intensity Focused Ultrasound offers women a non-invasive alternative to traditional surgery.',
    author: 'Dennis Muritu',
    date: '2025-07-01',
    category: 'Medical Innovation',
    image: '/news/non-invasive-ultrasound-tech-03.jpg',
    imageAlt:
      'Dr Evelyn Muthoka introducing the HIFU treatment system at the Nairobi HIFU Centre',
    imageCaption:
      'Dr Evelyn Muthoka, Consultant Obstetrician Gynaecologist and HIFU Specialist, explains how she treats patients at the Nairobi HIFU Centre. Photo: Courtesy.',
    body: [
      {
        type: 'paragraph',
        text: 'A revolutionary shift in the medical treatment of fibroids is gaining momentum with the increasing adoption of High-Intensity Focused Ultrasound (HIFU) ablation, a groundbreaking non-invasive technology now being used to treat uterine fibroids in Kenya. This innovative approach employs precisely directed ultrasound waves, presenting a compelling alternative to traditional surgical procedures. By offering the potential to treat fibroids without incisions, HIFU promises reduced recovery time and fewer surgical complications for patients.',
      },
      {
        type: 'paragraph',
        text: 'At the core of this advancement lies the fundamental principle of ultrasound: sound waves operating at frequencies beyond human hearing, exceeding 20,000 Hertz. HIFU technology focuses these high-frequency sound waves onto a specific target within the body, creating a concentrated energy beam. This focused ultrasound allows clinicians to target and treat diseased tissue, specifically fibroids, with remarkable accuracy.',
      },
      {
        type: 'paragraph',
        text: 'The process of HIFU ablation can be likened to focusing the sun’s rays through a magnifying glass. Just as the lens concentrates solar energy at a single point to generate intense heat, HIFU technology focuses ultrasound waves to create a thermal lesion within a fibroid. This localised heat, reaching temperatures of 65–100°C or higher, induces irreversible coagulative necrosis and effectively destroys fibroid cells. Crucially, this process is designed to avoid damage to surrounding healthy tissues, a principle known as conformal ablation.',
      },
      {
        type: 'paragraph',
        text: 'The HIFU System developed by Chongqing Haifu Medical Technology Co., Ltd., which delivered its first treatment in 1997, is at the forefront of this technology. The system includes models such as the JC, JC200 and JC300, representing years of dedicated research and development. Each model is tailored to specific clinical applications to support optimal treatment outcomes for a diverse range of patients.',
      },
      {
        type: 'paragraph',
        text: 'The clinical applications of the HIFU System extend to the non-surgical treatment of uterine fibroids and adenomyosis, conditions that can be debilitating for women. The system offers an alternative to hysterectomy, the surgical removal of the uterus, or myomectomy, the surgical removal of fibroids.',
      },
      {
        type: 'paragraph',
        text: 'The global adoption of the HIFU System highlights its efficacy and safety. Clinicians in 33 countries and regions worldwide—including the United Kingdom, Germany, Egypt, Argentina, Singapore, Korea, Japan, South Africa and Nigeria—have embraced the technology. International recognition of HIFU’s benefits is growing, with medical institutions such as John Radcliffe Hospital in Oxford, UK, pioneering its use from 2002. In Spain, health officials have advocated for broader adoption in treating uterine fibroids and adenomyosis. The system is also widely used in South Korea, with regulatory approvals for several indications.',
      },
      {
        type: 'paragraph',
        text: 'More than 318,572 patients had been treated with the HIFU ablation system as of December 2024. This extensive body of clinical experience, together with studies published in peer-reviewed journals, provides evidence supporting HIFU’s safety and efficacy in treating fibroids.',
      },
      {
        type: 'paragraph',
        text: 'Clinical studies have demonstrated that HIFU ablation can achieve outcomes comparable to traditional surgical procedures for fibroids, with the added advantages of fewer complications, shorter hospital stays and lower overall medical costs. The non-invasive nature of the procedure—without incisions, punctures or bleeding—can translate to reduced pain and faster recovery times for patients.',
      },
      {
        type: 'paragraph',
        text: 'HIFU ablation can also eliminate the need for general or spinal anaesthesia in the treatment of benign fibroids. Treatment planning considers the size, shape and location of each fibroid while aiming to preserve healthy organs and minimise collateral damage. In many cases, one treatment session is sufficient; the procedure may also be repeated if clinically necessary. Real-time ultrasound imaging supports precision throughout treatment.',
      },
      {
        type: 'paragraph',
        text: 'As adoption expands, the HIFU System is distinguished by its high energy output and its ability to achieve substantial fibroid ablation in one session for suitable patients. This efficiency can support better patient outcomes and reduce the overall treatment burden.',
      },
      {
        type: 'paragraph',
        text: 'The reported overall effectiveness of HIFU ablation for fibroids exceeds 95 per cent. Where treatment outcomes are less than optimal, clinicians can consider alternative strategies, including repeat HIFU following an individual assessment.',
      },
      {
        type: 'paragraph',
        text: 'Ultrasound imaging can show immediate changes after the procedure, including loss of blood supply to the treated fibroid tissue. Fibroid shrinkage is gradual and commonly occurs over one to six months. While new or recurrent fibroids elsewhere are possible, repeat HIFU may offer an additional treatment option. Cost varies according to several factors, but can be lower than minimally invasive surgery because of shorter hospital stays, faster recovery, the absence of scars and bleeding, reduced injury to neighbouring tissues and the potential to preserve fertility.',
      },
      {
        type: 'heading',
        text: 'Our first client shares her experience at Nairobi HIFU Centre',
      },
      {
        type: 'paragraph',
        text: 'L.O., a patient in Nairobi recovering from fibroids, shared her positive experience with HIFU treatment at HIFU Medical Services Nairobi. She had experienced excessive bleeding and abdominal bloating for approximately seven years before undergoing the HIFU procedure on February 18.',
      },
      {
        type: 'quote',
        text: 'I feel okay because the procedure went very well and was seamless, and I’ve had an easy recovery period. I had a bit of abdominal discomfort and fatigue, which resolved within the first and second week after my procedure.',
        attribution: 'L.O., HIFU patient',
      },
      {
        type: 'paragraph',
        text: 'She reported feeling much better, with reduced abdominal bloating and increased energy levels. “My back pain is less and I feel like I am on the right track,” she added. She encouraged other patients experiencing similar symptoms to consider the potential benefits of the non-invasive procedure.',
      },
      {
        type: 'quote',
        text: 'My hospital stay was brief. I was here in the morning and left by the evening, so it was very convenient and painless for me.',
        attribution: 'L.O., HIFU patient',
      },
      {
        type: 'heading',
        text: 'A new option for women with fibroids and adenomyosis',
      },
      {
        type: 'paragraph',
        text: 'Dr Kireki Omanwa, President of the Kenya Obstetrical and Gynaecological Society (KOGS), highlighted HIFU as a novel, non-invasive method for treating fibroids. He emphasised that fibroids and adenomyosis affect a significant number of women, particularly during their reproductive years, and that HIFU Medical Services Nairobi houses one of only a few such machines in Africa.',
      },
      {
        type: 'quote',
        text: 'We have one machine in Nairobi, one in Egypt, two in Nigeria, one in Tanzania and one in South Africa, making a total of six machines in the whole of Africa.',
        attribution: 'Dr Kireki Omanwa, KOGS President',
      },
      {
        type: 'paragraph',
        text: 'Dr Omanwa explained that more than 3,000 cases had been treated in Africa and pointed to the prevalence of fibroids among women of African origin during their reproductive years.',
      },
      {
        type: 'quote',
        text: 'The traditional way to treat fibroids is by surgery—open or laparoscopic. This entails taking patients to theatre, where we make an incision to reach and remove the fibroids, but the HIFU method is non-invasive.',
        attribution: 'Dr Kireki Omanwa, KOGS President',
      },
      {
        type: 'quote',
        text: 'Women do not go to theatre, so they do not need anaesthesia or recovery time in the ward. This has a huge advantage for patients, both physically and psychologically.',
        attribution: 'Dr Kireki Omanwa, KOGS President',
      },
      {
        type: 'quote',
        text: 'Adenomyosis can cause very painful periods because tissue similar to the lining of the uterus is embedded in the uterine muscle. HIFU is an option for women who do not want surgery and want to continue having children.',
        attribution: 'Dr Kireki Omanwa, KOGS President',
      },
      {
        type: 'paragraph',
        text: 'He advised women experiencing problems with fibroids to ask their gynaecologists about HIFU. “As the Kenya Obstetrical and Gynaecological Society, we are very happy that we have another method of treating women,” he said.',
      },
    ],
  },
  {
    kind: 'video',
    slug: 'family-health-fibroids-hifu',
    title: 'Family Health | Fibroids Hifu',
    excerpt:
      'Watch this Family Health feature exploring uterine fibroids and HIFU as a non-invasive treatment option for women.',
    author: 'Family Media',
    date: '2025-06-29',
    category: 'Video',
    image: '/news/family-health-fibroids-hifu.jpg',
    imageAlt: 'Family Health video about fibroids and HIFU treatment',
    imageCaption: 'Family Health | Fibroids Hifu. Video hosted on YouTube.',
    body: [],
    videoId: '9YJGEDs32iQ',
    externalUrl: 'https://www.youtube.com/watch?v=9YJGEDs32iQ',
  },
  {
    kind: 'external',
    slug: 'revolutionary-fibroid-treatment-arrives-in-kenya',
    title:
      'Revolutionary Fibroid Treatment Arrives in Kenya: HIFU Offers Incision-Free Hope for Women',
    excerpt:
      'Kenya Newspost reports on the growing adoption of High-Intensity Focused Ultrasound as an incision-free alternative for women seeking treatment for uterine fibroids.',
    author: 'Kenya Newspost',
    date: '2025-08-01',
    category: 'Media Coverage',
    image: '/news/revolutionary-fibroid-treatment-kenya-newspost.png',
    imageAlt: 'Kenya Newspost coverage of HIFU fibroid treatment in Kenya',
    imageCaption: 'External media coverage published by Kenya Newspost.',
    body: [],
    externalUrl:
      'https://kenyanewspost.co.ke/2025/07/21/revolutionary-fibroid-treatment-arrives-in-kenya-hifu-offers-incision-free-hope-for-women/',
  },
  {
    kind: 'video',
    slug: 'hifu-medical-service-citizen-tv',
    title: 'HIFU Medical Service – Citizen TV',
    excerpt:
      'Citizen TV Kenya follows one woman’s experience with fibroids and visits Nairobi HIFU Treatment Centre to explore focused ultrasound treatment.',
    author: 'Citizen TV Kenya',
    date: '2025-06-08',
    category: 'Video',
    image: '/news/hifu-medical-service-citizen-tv.jpg',
    imageAlt: 'Citizen TV feature about HIFU Medical Service and fibroid treatment',
    imageCaption: 'HIFU Medical Service – Citizen TV. Video hosted on YouTube.',
    body: [],
    videoId: 'CHzgzzMkwZI',
    externalUrl: 'https://www.youtube.com/watch?v=CHzgzzMkwZI',
  },
  {
    kind: 'article',
    slug: 'non-invasive-ultrasound-tech-offers-new-hope-for-women-with-fibroids',
    title: 'Non-invasive ultrasound tech offers new hope for women with fibroids',
    excerpt:
      'By offering the potential to treat fibroids without incisions, HIFU promises reduced recovery time and minimised surgical complications.',
    author: 'Magdalene Saya',
    date: '2025-05-21',
    category: 'Women’s Health',
    image: '/news/non-invasive-ultrasound-tech-02.jpg',
    imageAlt:
      'Dr Evelyn Muthoka standing beside the HIFU treatment system',
    imageCaption:
      'Dr Evelyn Muthoka, Consultant Obstetrician Gynaecologist and HIFU Specialist, explains how she treats patients at the Nairobi HIFU Centre. Photo: Handout.',
    externalUrl:
      'https://www.the-star.co.ke/health/2025-05-21-non-invasive-ultrasound-tech-offers-new-hope-for-women-with-fibroids',
    sourceLabel: 'The Star',
    body: [
      {
        type: 'paragraph',
        text: 'Rita—not her real name—has been recovering at home after undergoing treatment for fibroids in February. She had suffered from excessive bleeding and abdominal bloating for approximately seven years.',
      },
      {
        type: 'paragraph',
        text: 'She is among several patients who have undergone High-Intensity Focused Ultrasound (HIFU) ablation, a groundbreaking non-invasive technology now being used to treat uterine fibroids in Kenya.',
      },
      {
        type: 'quote',
        text: 'I feel okay because the procedure went very well and was seamless, and I have had an easy recovery period. I had a bit of abdominal discomfort and fatigue, which resolved within the first and second week after my procedure.',
        attribution: 'Rita, HIFU patient',
      },
      {
        type: 'paragraph',
        text: 'She now feels much better, with reduced abdominal bloating and increased energy levels.',
      },
      {
        type: 'image',
        src: '/news/non-invasive-ultrasound-tech-02.jpg',
        alt: 'Dr Evelyn Muthoka standing beside the HIFU treatment system',
        caption:
          'Dr Evelyn Muthoka explains the HIFU treatment system at the Nairobi HIFU Centre. Photo: Handout.',
      },
      {
        type: 'heading',
        text: 'How focused ultrasound targets fibroids',
      },
      {
        type: 'paragraph',
        text: 'HIFU is an innovative approach that employs precisely directed ultrasound waves, presenting a compelling alternative to traditional surgical procedures. By offering effective treatment of fibroids without incisions, HIFU promises reduced recovery time and minimised surgical complications for patients.',
      },
      {
        type: 'paragraph',
        text: 'The technology focuses high-frequency sound waves onto a specific target within the body, creating a concentrated energy beam. Focused ultrasound allows clinicians to target and treat diseased tissue, specifically fibroids, with remarkable accuracy.',
      },
      {
        type: 'paragraph',
        text: 'HIFU technology creates a thermal lesion within a fibroid. The localised heat, reaching temperatures of 65–100°C or higher, induces irreversible coagulative necrosis and destroys the fibroid cells. Crucially, the process is designed to avoid damage to surrounding healthy tissues, a principle known as conformal ablation.',
      },
      {
        type: 'image',
        src: '/news/non-invasive-ultrasound-tech-03.jpg',
        alt: 'Dr Evelyn Muthoka explaining the controls of the HIFU system',
        caption:
          'Dr Evelyn Muthoka demonstrates the HIFU system controls at the Nairobi HIFU Centre. Photo: Handout.',
      },
      {
        type: 'heading',
        text: 'A non-invasive option for women in Africa',
      },
      {
        type: 'paragraph',
        text: 'Dr Kireki Omanwa, President of the Kenya Obstetrical and Gynaecological Society, said fibroids and adenomyosis affect a significant number of women, particularly during their reproductive years. HIFU Medical Services Nairobi houses one of the few such machines in Africa.',
      },
      {
        type: 'quote',
        text: 'We have one machine in Nairobi, one in Egypt, two in Nigeria, one in Tanzania and one in South Africa, making a total of six machines in the whole of Africa.',
        attribution: 'Dr Kireki Omanwa, KOGS President',
      },
      {
        type: 'paragraph',
        text: 'More than 3,000 cases have been treated in Africa.',
      },
      {
        type: 'quote',
        text: 'The traditional way to treat fibroids is by surgery—open or laparoscopic. This entails taking patients to theatre, where we make an incision to reach and remove the fibroids, but the HIFU method is non-invasive.',
        attribution: 'Dr Kireki Omanwa, KOGS President',
      },
      {
        type: 'paragraph',
        text: 'With HIFU, patients do not go to theatre, so they do not need anaesthesia or recovery time in the ward. This can offer significant physical and psychological advantages for patients.',
      },
      {
        type: 'paragraph',
        text: 'Adenomyosis can cause very painful periods when tissue similar to the lining of the uterus grows within the uterine muscle. HIFU may be an option for women who want to avoid surgery and preserve the possibility of having children.',
      },
      {
        type: 'paragraph',
        text: 'Dr Omanwa advised women experiencing problems with fibroids to ask their gynaecologists about HIFU.',
      },
    ],
  },
  {
    kind: 'article',
    slug: 'hifu-showcased-at-major-medical-conferences',
    title: 'HIFU Showcased at Major Medical Conferences',
    excerpt:
      'HIFU has taken an active role in major women’s health and gynaecology conferences, sharing clinical insight into non-invasive treatment and emerging applications.',
    author: 'Nairobi HIFU Treatment Centre',
    // First recorded in the site archive. The original publication date is unknown.
    date: '2026-09-23',
    archived: true,
    category: 'Events & Conferences',
    image: '/news/hifu-medical-conferences.svg',
    imageAlt: 'HIFU at medical conferences 2023 to 2025',
    imageCaption: 'Clinical education, professional exchange and women-centred innovation.',
    body: [
      {
        type: 'paragraph',
        text: 'HIFU (High-Intensity Focused Ultrasound) has actively participated in various medical conferences, with keynote presentations at the Kenya Obstetrical and Gynaecological Society (KOGS) Annual Conference for three consecutive years: 2023, 2024 and 2025.',
      },
      {
        type: 'paragraph',
        text: 'HIFU was also featured at the Women’s Health Awareness Summit, where we delivered key presentations on the role of non-invasive treatments in gynaecology.',
      },
      {
        type: 'paragraph',
        text: 'These sessions give clinicians a chance to discuss new applications of HIFU and share their experiences of patient care.',
      },
    ],
  },
]

export const newsArticles = articles.sort((a, b) => b.date.localeCompare(a.date))

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' })

export function newsDate(article: NewsArticle) {
  return (article.archived ? 'Archived ' : '') + dateFormat.format(new Date(article.date))
}

export function getNewsArticle(slug: string) {
  return newsArticles.find((article) => article.slug === slug)
}
