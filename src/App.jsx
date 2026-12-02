import { useState } from 'react'
import {
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  Globe2,
  Mail,
  Building2,
} from 'lucide-react'
import {
  HERO_STATS,
  K12_STAGES,
  CAMPUSES,
  FACILITIES,
  CLUBS,
  SPIRIT_PILLARS,
  NEWS_ITEMS,
} from './data/schoolData'

function CrestLogo({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${
          light
            ? 'border-[#D4A94A] bg-[#132B52] text-[#D4A94A]'
            : 'border-[#0F274A] bg-[#0F274A] text-[#D4A94A]'
        }`}
      >
        <GraduationCap className="h-5 w-5" />
      </div>
      <div className="leading-tight">
        <div
          className={`text-base font-bold tracking-wide ${
            light ? 'text-white' : 'text-[#0F274A]'
          }`}
        >
          大光华教育集团
        </div>
        <div
          className={`text-[10px] font-medium tracking-[0.14em] ${
            light ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          DAGUANGHUA EDUCATION · EST. 1998
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [activeStageId, setActiveStageId] = useState('primary')
  const [selectedCampus, setSelectedCampus] = useState('新余大光华国际学校')
  const [studentName, setStudentName] = useState('')
  const [gradeStage, setGradeStage] = useState('小学部 1-6年级')
  const [parentPhone, setParentPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const activeStage =
    K12_STAGES.find((stage) => stage.id === activeStageId) || K12_STAGES[0]

  const scrollToAdmissions = (campusName) => {
    if (campusName) {
      setSelectedCampus(campusName)
    }
    const el = document.getElementById('admissions')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!studentName.trim() || !parentPhone.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* 1. Top Utility Bar */}
      <div className="bg-[#0A1B38] text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded bg-[#B42025] px-2 py-0.5 text-[11px] font-semibold text-white">
              一集团三校区联动
            </span>
            <div className="hidden items-center gap-3 text-slate-300 md:flex">
              <a href="#campuses" className="transition hover:text-white">
                新余大光华国际学校
              </a>
              <span className="text-slate-600">|</span>
              <a href="#campuses" className="transition hover:text-white">
                威海大光华国际学校
              </a>
              <span className="text-slate-600">|</span>
              <a href="#campuses" className="transition hover:text-white">
                黄冈大光华高级中学
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-white">
              <Phone className="h-3.5 w-3.5 text-[#D4A94A]" />
              招生咨询热线：027-5981 9788
            </span>
            <span className="hidden text-slate-600 sm:inline">|</span>
            <a href="#admissions" className="hidden transition hover:text-white sm:inline">
              家长登录入口
            </a>
            <span className="hidden text-slate-600 sm:inline">|</span>
            <a href="#footer" className="hidden transition hover:text-white sm:inline">
              招聘英才
            </a>
            <span className="hidden text-slate-600 sm:inline">|</span>
            <span className="cursor-pointer font-medium text-slate-200 hover:text-white">
              EN / 中文
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#hero">
            <CrestLogo />
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-700 lg:flex">
            <a href="#hero" className="font-semibold text-[#B42025]">
              首页
            </a>
            <a href="#k12" className="transition hover:text-[#B42025]">
              K12课程体系
            </a>
            <a href="#campuses" className="transition hover:text-[#B42025]">
              三大校区
            </a>
            <a href="#campus-life" className="transition hover:text-[#B42025]">
              大美校园与社团
            </a>
            <a href="#spirit" className="transition hover:text-[#B42025]">
              办学理念
            </a>
            <a href="#news" className="transition hover:text-[#B42025]">
              动态专栏
            </a>
          </nav>

          <button
            onClick={() => scrollToAdmissions()}
            className="cursor-pointer rounded-md bg-[#B42025] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#96181C] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            预约校园开放日
          </button>
        </div>
      </header>

      {/* 3. Hero Section */}
      <section id="hero" className="relative bg-[#0B1E3B]">
        <div className="relative min-h-[540px] overflow-hidden sm:min-h-[600px]">
          <img
            src="/images/hero-campus.jpg"
            alt="大光华教育集团生态校园"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1B38]/90 via-[#0F274A]/70 to-[#0F274A]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E3B] via-transparent to-transparent" />

          <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-4 pt-16 pb-32 sm:px-6 sm:pt-20 sm:pb-36 lg:px-8">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#D4A94A]/50 bg-[#0F274A]/80 px-4 py-1.5 text-xs font-medium text-[#E8C878] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4A94A]" />
              始于 1998 · 十二年一贯制高品质教育集团
            </div>

            <h1 className="font-serif-sc max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[56px] lg:leading-[1.18]">
              办百年强校
              <br />
              育全球视野时代英才
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              深耕基础教育二十八载，布局新余、威海、黄冈三大生态寄宿制校区，以国家核心课程为根基，融合剑桥国际文凭课程（IB/A-Level）与素质拓展特色课程，让每一位学子都能绽放光芒、笃定成长。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToAdmissions()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#B42025] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#96181C]"
              >
                立即预约校园参观
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#k12"
                className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                探索 K12 贯通培养体系
              </a>
            </div>
          </div>
        </div>

        {/* Floating Stats Bar */}
        <div className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-slate-200 rounded-xl bg-white px-4 py-6 shadow-xl sm:grid-cols-5 sm:divide-x sm:divide-y-0 sm:px-6">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center px-3 py-2 text-center ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="font-serif-sc text-2xl font-bold text-[#0F274A] sm:text-3xl">
                  {stat.value}
                  <span className="ml-0.5 text-sm font-semibold text-[#B42025]">
                    {stat.unit}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. K-12 Holistic Pathway Section */}
      <section id="k12" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#B42025]">
              — K-12 HOLISTIC PATHWAY —
            </div>
            <h2 className="font-serif-sc mt-2 text-3xl font-bold text-[#0F274A] sm:text-4xl">
              十二年一贯制全学段培养体系
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
              遵循青少年身心成长规律，构建“双语启蒙—学科奠基—个性多元—国际接轨”的贯通式育人闭环
            </p>
          </div>

          {/* 4 Interactive Stage Cards */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {K12_STAGES.map((stage) => {
              const isActive = stage.id === activeStageId
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-6 text-left transition-all ${
                    isActive
                      ? 'border-[#B42025] bg-white shadow-lg ring-1 ring-[#B42025]/20'
                      : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[11px] font-bold tracking-wider ${
                          isActive ? 'text-[#B42025]' : 'text-[#C89B3C]'
                        }`}
                      >
                        {stage.tag}
                      </span>
                      <span
                        className={`font-serif-sc text-lg font-bold ${
                          isActive ? 'text-[#B42025]' : 'text-slate-300'
                        }`}
                      >
                        {stage.num}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-[#0F274A]">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#B42025]">
                      {stage.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {stage.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Dark Navy Dynamic Banner */}
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-xl bg-[#0F274A] p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-3xl">
              <div className="text-[11px] font-semibold tracking-[0.14em] text-[#D4A94A]">
                {activeStage.bannerEyebrow}
              </div>
              <h3 className="mt-1.5 text-lg font-bold text-white sm:text-xl">
                {activeStage.bannerTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {activeStage.bannerDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToAdmissions()}
              className="shrink-0 cursor-pointer rounded-md bg-[#B42025] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#96181C] sm:text-sm"
            >
              {activeStage.ctaLabel}
            </button>
          </div>
        </div>
      </section>

      {/* 5. Flagship Campuses Section */}
      <section id="campuses" className="bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] text-[#B42025]">
                — OUR FLAGSHIP CAMPUSES —
              </div>
              <h2 className="font-serif-sc mt-2 text-3xl font-bold text-[#0F274A] sm:text-4xl">
                一集团三校区 · 现代化寄宿书院矩阵
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
              三大校区均按高标准生态校园规划，配备现代化教学楼、恒温游泳馆与国际化生活设施。
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CAMPUSES.map((campus) => (
              <article
                key={campus.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={campus.image}
                    alt={campus.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded bg-[#0F274A]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    {campus.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#0F274A]">
                      {campus.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#B42025]" />
                      {campus.location}
                    </div>

                    {/* 3-Column Metrics */}
                    <div className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-lg bg-[#F7F5F0] py-3 text-center">
                      {campus.metrics.map((m) => (
                        <div key={m.label} className="px-2">
                          <div className="text-base font-bold text-[#B42025]">
                            {m.value}
                            <span className="ml-0.5 text-[11px] font-medium">
                              {m.unit}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-500">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-slate-600">
                      {campus.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-[11px] font-medium text-slate-500">
                      {campus.tags}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToAdmissions(campus.name)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#0F274A] transition hover:text-[#B42025]"
                    >
                      预约探校
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Campus Life & Student Clubs */}
      <section id="campus-life" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] text-[#B42025]">
                — CAMPUS LIFE &amp; STUDENT CLUBS —
              </div>
              <h2 className="font-serif-sc mt-2 text-3xl font-bold text-[#0F274A] sm:text-4xl">
                一流场馆设施与多元学生俱乐部
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
              尊重个性差异，打造课堂之外的第二成长空间，让每位学子拥有一项终身热爱的运动或艺术特长。
            </p>
          </div>

          {/* Top 2 Wide Facility Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {FACILITIES.map((item) => (
              <div
                key={item.title}
                className="group relative h-64 overflow-hidden rounded-xl shadow-md sm:h-72"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B38]/95 via-[#0A1B38]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="inline-block rounded bg-[#B42025] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-200">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom 3 Club Cards */}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {CLUBS.map((club) => (
              <div
                key={club.title}
                className="group relative h-56 overflow-hidden rounded-xl shadow-md"
              >
                <img
                  src={club.image}
                  alt={club.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B38]/95 via-[#0A1B38]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="inline-block rounded bg-[#B42025] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
                    {club.tag}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-white">
                    {club.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-200">
                    {club.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Spirit & Motto Section */}
      <section id="spirit" className="bg-[#0F274A] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#D4A94A]">
              — OUR SPIRIT &amp; MOTTO —
            </div>
            <h2 className="font-serif-sc mt-3 text-3xl font-bold text-[#E8C878] sm:text-4xl">
              “大爱无疆，日月光华”
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-200">
              校训：厚德博学，自强第一；校风：和谐进取，争创名校。我们始终把立德树人放在教育事业的首位，注重培养既有家国情怀又具国际视野的时代英才。
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#D4A94A]" />
                立德树人 · 五育并举
              </span>
              <span className="flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-[#D4A94A]" />
                中西融通 · 卓越成长
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {SPIRIT_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-[#D4A94A]/50 hover:bg-white/10"
              >
                <div className="text-[11px] font-bold tracking-wider text-[#D4A94A]">
                  {pillar.num}
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Campus News & Admissions Visit Form */}
      <section id="news" className="bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: News & Media */}
          <div className="lg:col-span-7">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#B42025]">
              — CAMPUS NEWS &amp; MEDIA —
            </div>
            <h2 className="font-serif-sc mt-2 text-3xl font-bold text-[#0F274A]">
              校园动态与媒体聚焦
            </h2>

            <div className="mt-7 space-y-4">
              {NEWS_ITEMS.map((news) => (
                <article
                  key={news.title}
                  className="group flex gap-4 rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-[#B42025]/40 hover:shadow-md"
                >
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-[#F7F5F0] text-center">
                    <span className="font-serif-sc text-xl font-bold text-[#B42025]">
                      {news.day}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500">
                      {news.month}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0F274A] transition group-hover:text-[#B42025] sm:text-base">
                      {news.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {news.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Admissions Direct Form */}
          <div id="admissions" className="lg:col-span-5">
            <div className="rounded-xl border-t-4 border-[#B42025] bg-white p-6 shadow-lg sm:p-7">
              <h3 className="text-xl font-bold text-[#0F274A]">
                招生直通车 · 预约探校
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                填写下方信息，招生办老师将在 24 小时内与您联系安排一对一探校
              </p>

              {/* Quick Campus Pills */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {CAMPUSES.map((c) => {
                  const active = selectedCampus === c.name
                  const shortLabel = c.name.slice(0, 2) + '校区'
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedCampus(c.name)
                        setSubmitted(false)
                      }}
                      className={`cursor-pointer rounded-md border px-2 py-2 text-center text-xs font-semibold transition ${
                        active
                          ? 'border-[#B42025] bg-[#B42025]/5 text-[#B42025]'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  )
                })}
              </div>

              {submitted ? (
                <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
                  <h4 className="mt-2 text-sm font-bold text-emerald-900">
                    预约申请已提交成功
                  </h4>
                  <p className="mt-1 text-xs text-emerald-700">
                    感谢 {studentName} 家长！{selectedCampus}招生老师将尽快致电{' '}
                    {parentPhone} 确认探校日程。
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setStudentName('')
                      setParentPhone('')
                    }}
                    className="mt-4 cursor-pointer text-xs font-semibold text-emerald-800 underline"
                  >
                    继续为其他学生预约
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">
                        学生姓名
                      </label>
                      <input
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="请输入学生姓名"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs focus:border-[#B42025] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">
                        意向入读学段
                      </label>
                      <select
                        value={gradeStage}
                        onChange={(e) => setGradeStage(e.target.value)}
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#B42025] focus:outline-none"
                      >
                        <option>小学部 1-6年级</option>
                        <option>初中部 7-9年级</option>
                        <option>高中部 10-12年级</option>
                        <option>国际部 / 留学生部</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">
                        意向入读校区
                      </label>
                      <select
                        value={selectedCampus}
                        onChange={(e) => setSelectedCampus(e.target.value)}
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs focus:border-[#B42025] focus:outline-none"
                      >
                        {CAMPUSES.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">
                        家长联系电话
                      </label>
                      <input
                        type="tel"
                        required
                        value={parentPhone}
                        onChange={(e) => setParentPhone(e.target.value)}
                        placeholder="请输入11位手机号"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-xs focus:border-[#B42025] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-md bg-[#B42025] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#96181C]"
                  >
                    提交校园开放日申请
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer id="footer" className="bg-[#0B1E3B] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <CrestLogo light />
            <div className="mt-4 space-y-2 text-xs leading-relaxed text-slate-400">
              <p className="flex items-start gap-2">
                <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A94A]" />
                集团总部：湖北省武汉市东湖新技术开发区光谷大道
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#D4A94A]" />
                咨询热线：027-5981 9788
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#D4A94A]" />
                whdgh_hr@163.com
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">关于大光华</h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#hero" className="hover:text-white">
                  集团概况与历史沿革
                </a>
              </li>
              <li>
                <a href="#spirit" className="hover:text-white">
                  办学理念与育人目标
                </a>
              </li>
              <li>
                <a href="#k12" className="hover:text-white">
                  名师团队与教育研究院
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-white">
                  荣誉资质与社会评价
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">旗下学校直达</h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#campuses" className="hover:text-white">
                  新余大光华国际学校
                </a>
              </li>
              <li>
                <a href="#campuses" className="hover:text-white">
                  威海大光华国际学校
                </a>
              </li>
              <li>
                <a href="#campuses" className="hover:text-white">
                  黄冈大光华高级中学
                </a>
              </li>
              <li>
                <a href="#k12" className="hover:text-white">
                  国际部与留学生中心
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">招生与人才招聘</h4>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#admissions" className="hover:text-white">
                  2026年秋季招生简章
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-white">
                  在线预约校园开放日
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-white">
                  骨干教师招聘及投递
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-white">
                  教职工在线办公平台
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-8">
            <p>© 2026 武汉大光华教育集团有限公司 版权所有</p>
            <div className="flex items-center gap-4">
              <a href="#hero" className="hover:text-slate-300">
                官方网站
              </a>
              <a href="#footer" className="hover:text-slate-300">
                隐私政策
              </a>
              <a href="#admissions" className="hover:text-slate-300">
                联系我们
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
