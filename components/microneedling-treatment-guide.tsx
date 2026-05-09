"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, ChevronLeft, ChevronRight, Clock, CheckCircle, Trophy, Star, Sparkles, Play, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface TreatmentStep {
  id: number
  title: string
  duration: string
  image: string
  video?: string // Added optional video property
  illustration?: string // Added optional illustration property
  description: string
  benefits: string[]
}

const treatmentSteps: TreatmentStep[] = [
  {
    id: 1,
    title: "تحديد أعمدة الميزاب الشفوي",
    duration: "48 ثانية",
    image: "/images/step 1.png",
    video: "https://player.vimeo.com/video/1155571172?h=7f2b0a4b63&badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "بقلمكِ الأبيض ويديكِ المرتديتين للقفازات، ابدئي برسم خطوط الميزاب الشفوي لمحاذاة وسط الوجه. ثم حدّدي طرفَي قوس كيوبيد واربطي الخطوط الخارجية بزاويتَي الفم. اختمي بانحناء الشفة السفلى: هذا التسلسل الدقيق يسمح لكِ بتثبيت شكل متماثل تماماً قبل الانتقال إلى التصبيغ.",
    benefits: ["نقاط مرجعية مركزية", "تماثل مضمون", "أساس دقيق"],
  },
  {
    id: 2,
    title: "إنهاء الرسم وتركيب الخرطوشة",
    duration: "25 ثانية",
    image: "/images/step 2.png",
    video: "https://player.vimeo.com/video/1155571341?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "بمجرّد اكتمال التحديد، نقّحي الخطوط باستخدام فرشاة دقيقة لضمان حدّة مطلقة قبل الوخز. ثم انتقلي إلى التحضير الصحّي: افتحي خرطوشتكِ المعقّمة دون لمس الإبرة، أدخليها في الديرموغراف ولفّيها ربع لفة لتثبيتها بإحكام قبل التشغيل.",
    benefits: ["شكل V دقيق", "انحناءات متماثلة", "نقطة مركزية محدّدة"],
  },
  {
    id: 3,
    title: "تحميل الصبغة",
    duration: "30 ثانية",
    image: "/images/step 3.png",
    video: "https://player.vimeo.com/video/1155576169?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "املئي كأس الصبغة (أو الحلقة) بالصبغة. شغّلي الديرموغراف، ثم اغمسي طرف الإبرة عمودياً في الحبر. دعي الصبغة ترتفع طبيعياً إلى خزّان الخرطوشة بفعل الخاصّية الشعرية، مع الحرص على عدم لمس قاع الوعاء للحفاظ على حدّة الإبرة.",
    benefits: ["خط موحّد", "دليل دقيق", "محيط محدّد"],
  },
  {
    id: 4,
    title: "اختبار التدفّق والضربة الأولى",
    duration: "30 ثانية",
    image: "/images/step 4.jpeg",
    video: "https://player.vimeo.com/video/1155571308?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "قبل الشروع في الرسم الكامل، نفّذي دائماً اختبار أداء على جزء صغير من المحيط. ضعي الإبرة بزاوية 90° ونفّذي مقطعاً قصيراً: هذا يسمح لكِ بالتأكّد فوراً من أن الصبغة تنغرس بشكل صحيح وأن سرعة يدكِ متزامنة مع سرعة الجهاز.",
    benefits: ["شكل متوازن", "تماثل مثالي", "انسجام عام"],
  },
  {
    id: 5,
    title: "رسم المحيط العلوي",
    duration: "26 ثانية",
    image: "/images/step 5.jpeg",
    video: "https://player.vimeo.com/video/1155581409?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "ابدئي من طرف قوس كيوبيد وانزلي نحو الزاوية ببطء شديد. يجب أن تكون حركتكِ جراحية: لا تكنسي، بل ارسمي خطّاً متّصلاً مع الحفاظ على عمق ثابت. هذا الانتظام هو ما يضمن لكِ محيطاً حادّاً ومحدّداً من المحاولة الأولى دون الحاجة إلى المرور عليه مجدّداً.",
    benefits: ["تماثل مُتحقّق منه", "نسب صحيحة", "تعديلات ممكنة"],
  },
  {
    id: 6,
    title: "رسم المحيط السفلي",
    duration: "54 ثانية",
    image: "/images/step 6.png",
    video: "https://player.vimeo.com/video/1155571107?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "ارسمي انحناء الشفة السفلى لإتمام إطار الفم. تأكّدي من اتّصال سلس مع الزوايا مع الحفاظ على عمق ثابت طوال الرسم. هذا المحيط ضروري \"لتثبيت\" الشكل وإعطاء تأثير الامتلاء البصري اللازم لفم متناسق.",
    benefits: ["تعقيم مضمون", "سلامة مكفولة", "تأكّد من المعدّات"],
  },
  {
    id: 7,
    title: "التنظيف والتحقّق من الرسم",
    duration: "9 ثوانٍ",
    image: "/images/step 7.png",
    video: "https://player.vimeo.com/video/1155571277?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "مرّري منديلاً مبلّلاً على الفم بأكمله لإزالة الصبغة الزائدة ومحو الخطوط البيضاء التحضيرية. هذا التنظيف ضروري لإظهار الخط الفعلي للوشم والتحقّق فوراً من حدّة المحيط قبل الانتقال إلى التعبئة.",
    benefits: ["تثبيت آمن", "ثبات مضمون", "آلية مُتحقّق منها"],
  },
  {
    id: 8,
    title: "تعزيز المحيط وتثبيته",
    duration: "9 ثوانٍ",
    image: "/images/step 8.png",
    video: "https://player.vimeo.com/video/1155571277?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "مرّي بدقّة على رسمكِ بالكامل \"لتثبيته\". هذا المرور الثاني يهدف إلى تكثيف الخط دون توسيعه: هدفكِ هو تأمين المحيط حتى لا يبهت عند بدء التعبئة. حافظي على نفس البطء ونفس العمق للحصول على حدود حادّة وثابتة.",
    benefits: ["عمق مثالي", "تقنية ملائمة", "إيداع دقيق"],
  },
  {
    id: 9,
    title: "التحقّق من ثبات المحيط",
    duration: "31 ثانية",
    image: "/images/step 9.jpeg",
    video: "https://player.vimeo.com/video/1155571195?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "نظّفي المنطقة بحزم لتقييم متانة رسمكِ بعد التعزيز. يجب أن تكون الصبغة مغروسة بشكل متجانس وأن يبقى الخط حادّاً حتى بعد المسح بالمنديل. هذا هو \"اختبار التحمّل\": إذا بهت الخط أو ظهر منقّطاً، فإن وخزكِ افتقر إلى العمق أو البطء.",
    benefits: ["حركة سلسة", "أداء مُتحقّق منه", "كفاءة مثلى"],
  },
  {
    id: 10,
    title: "تغيير الخرطوشة: الانتقال إلى التعبئة",
    duration: "23 ثانية",
    image: "/images/step 10.jpeg",
    video: "https://player.vimeo.com/video/1155584621?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "بعد تأمين المحيط، انزعي إبرة الرسم (لاينر) من جهازكِ. افتحي بشكل معقّم خرطوشتكِ الجديدة المخصّصة للتعبئة (غالباً ما تكون بإعداد أوسع). أدخليها وثبّتيها بإحكام: هذا التغيير في الأداة ضروري للانتقال من العمل الدقيق إلى تلوين لحم الشفاه.",
    benefits: ["تحميل مثالي", "تطبيق متحكَّم به", "لون موحّد"],
  },
  {
    id: 11,
    title: "مدخل إلى تقنية التعبئة",
    duration: "دقيقة و20 ثانية",
    image: "/images/step 11.png",
    video: "https://player.vimeo.com/video/1155571152?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "ابدئي التعبئة عند قوس كيوبيد بحركة كنس قصيرة ومنتظمة (تُسمّى غالباً \"البندول\"). أشبعي المنطقة تدريجياً بتداخل ضرباتكِ لتجنّب الفراغات، مع الحرص على ألّا تتجاوزي أبداً الحدّ الذي رسمتِه. حافظي على ضغط ثابت للحصول على لون موحّد من المرور الأول.",
    benefits: ["محيط دقيق", "خط متّصل", "تحديد حادّ"],
  },
  {
    id: 12,
    title: "تعبئة الشفة العليا",
    duration: "دقيقة وثانيتان",
    image: "/images/step 12.png",
    video: "https://player.vimeo.com/video/1155571259?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "ابدئي بتلوين الشفة العليا بحركة كنس بندولية. اعملي في أقسام صغيرة متدرّجة بتداخل المرورات للحصول على إشباع متجانس. حافظي على شدّ قوي للجلد واحرصي على ألّا تتجاوزي أبداً خط المحيط \"الحاجز\" أثناء حركات الذهاب والإياب.",
    benefits: ["تقييم الإشباع", "تعزيز اللون", "تحديد مثالي"],
  },
  {
    id: 13,
    title: "العمل الدقيق على زوايا الشفاه",
    duration: "39 ثانية",
    image: "/images/step 13.png",
    video: "https://player.vimeo.com/video/1155571319?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "قلّلي حركتكِ للعمل على منطقة المفصل في زوايا الشفاه. اربطي الشفة العليا بالسفلى بحركات قصيرة ودقيقة نحو داخل الفم. كوني يقظة: الجلد هنا رقيق جداً، يجب إشباع اللون دون إيذاء الطية لتجنّب أي هجرة للصبغة.",
    benefits: ["محيط حادّ", "تماثل مُتحقّق منه", "تحقّق من الانتظام"],
  },
  {
    id: 14,
    title: "إنهاء الشفة العليا",
    duration: "16 ثانية",
    image: "/images/step 14.png",
    video: "https://player.vimeo.com/video/1155588298?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "أكملي تلوين الشفة العليا بإشباع جسم الشفة حتى منطقة الانتقال (الخط الرطب). احرصي على تداخل خفيف مع المناطق السابقة لتجنّب \"ثقوب\" اللون أو الفواصل. الإشباع المتجانس والناعم في هذه المرحلة أمر حاسم لضمان نتيجة لا تشوبها شائبة بعد الالتئام.",
    benefits: ["خرطوشة جديدة", "إعداد ملائم", "الحفاظ على النظافة"],
  },
  {
    id: 15,
    title: "تعبئة الشفة السفلى",
    duration: "51 ثانية",
    image: "/images/step 15.png",
    video: "https://player.vimeo.com/video/1155571222?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "كرّري حركة الكنس على الشفة السفلى مع الحفاظ على شدّ مثالي للجلد. بما أن هذه المنطقة غالباً ما تكون أكثر امتلاءً، اعملي بانتظام لإشباع الصبغة في قلب الشفة، حيث ينعكس الضوء طبيعياً. تأكّدي من أن الانتقال مع المحيط يبقى غير ملحوظ.",
    benefits: ["تأثير بودرة", "مظهر طبيعي", "تقنية مُبكسلة"],
  },
  {
    id: 16,
    title: "إنهاء الشفة السفلى",
    duration: "32 ثانية",
    image: "/images/step 16.png",
    video: "https://player.vimeo.com/video/1155571237?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "أكملي التعبئة بالعمل على الجانب المقابل من الشفة السفلى. أولويتكِ هي تماثل الإشباع: يجب أن يكون اللون كثيفاً على اليسار كما هو على اليمين. تأكّدي من دمج الالتقاء في المنتصف بشكل مثالي حتى لا يبقى أي فاصل مرئي بعد اكتمال الالتئام.",
    benefits: ["لون متجانس", "إشباع موحّد", "حركة ثابتة"],
  },
  {
    id: 17,
    title: "قناع الصبغة (النقع)",
    duration: "22 ثانية",
    image: "/images/step 17.png",
    video: "https://player.vimeo.com/video/1155571060?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "لاختتام الجلسة، طبّقي طبقة سخيّة من الصبغة الصافية على الفم بأكمله باستخدام فرشاة دقيقة. اتركي هذا القناع لبضع دقائق. رغم أن الوشم مكتمل، فإن هذه الخطوة تساعد على إشباع آخر الفتحات الدقيقة للجلد، وتهدئة الأنسجة، وتحضير الشفاه لـ\"الكشف\" النهائي أثناء التنظيف الأخير.",
    benefits: ["مناطق حسّاسة", "زاوية ملائمة", "نتيجة حادّة"],
  },
  {
    id: 18,
    title: "تطبيق الإغلاق",
    duration: "10 ثوانٍ",
    image: "/images/step 18.png",
    video: "https://player.vimeo.com/video/1155571133?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "غطّي قناع الصبغة فوراً بفيلم بلاستيكي قابل للتمدّد. نعّمي الفيلم جيداً لإزالة فقاعات الهواء وضمان تماس محكم. هذا الإغلاق يمنع الصبغة من الجفاف ويعزّز امتصاصها النهائي من قِبل الأنسجة (تأثير النقع المتحكَّم به) أثناء وقت التثبيت.",
    benefits: ["طبقات متعدّدة", "عمق مُنشأ", "ثراء اللون"],
  },
  {
    id: 19,
    title: "التنظيف النهائي والكشف",
    duration: "40 ثانية",
    image: "/images/step 19.png",
    video: "https://player.vimeo.com/video/1155571291?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "انزعي الفيلم الواقي وانتقلي إلى التنظيف النهائي لإزالة كل الصبغة الزائدة التي تركها القناع. هذه هي خطوة \"الكشف\": امسحي دون خوف لاكتشاف اللون الحقيقي وإشباع عملكِ. اختمي بتطبيق لمسة من بلسم مهدّئ أو ملمّع لترطيب الشفاه فوراً وإبراز النتيجة للتصوير.",
    benefits: ["اختراق محسَّن", "ثبات أقصى", "تثبيت الصبغة"],
  },
  {
    id: 20,
    title: "التفقّد والتنظيف النهائي",
    duration: "22 ثانية",
    image: "/images/step 20.png",
    video: "https://player.vimeo.com/video/1155590411?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&loop=1&controls=0",
    description: "بعد إزالة الزائد، استخدمي منديلاً نظيفاً لإتقان تنظيف محيط الفم والجلد المحيط. هذه هي خطوة التحقّق النهائية: يجب أن تكون المنطقة نظيفة وخالية من البقع وجاهزة لاكتشاف العميلة والتقاط الصور.",
    benefits: ["لون مكشوف", "إشباع نهائي", "نتيجة موحّدة"],
  },
]

export default function LipBlushTreatmentGuide() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showCompletion, setShowCompletion] = useState(false)
  const [showMobileDetails, setShowMobileDetails] = useState(false)
  const [showFullScreenVideo, setShowFullScreenVideo] = useState(false)
  const [showFullScreenImage, setShowFullScreenImage] = useState(false)
  const [zoomedImageSrc, setZoomedImageSrc] = useState<string | null>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            if (currentStep < treatmentSteps.length - 1) {
              setCurrentStep((prevStep) => prevStep + 1)
              return 0
            } else {
              setIsPlaying(false)
              setShowCompletion(true)
              return 100
            }
          }
          return prev + 2
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentStep])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleReset = () => {
    setIsPlaying(false)
    setCurrentStep(0)
    setProgress(0)
    setShowCompletion(false)
    setShowMobileDetails(false)
    setShowFullScreenVideo(false)
    setShowFullScreenImage(false)
    setZoomedImageSrc(null)
  }

  const handleStepClick = (stepIndex: number) => {
    setCurrentStep(stepIndex)
    setProgress(0)
    setIsPlaying(false)
    setShowCompletion(false)
    setShowMobileDetails(false)
    setShowFullScreenVideo(false)
    setShowFullScreenImage(false)
    setZoomedImageSrc(null)
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setProgress(0)
      setIsPlaying(false)
      setShowCompletion(false)
      setShowMobileDetails(false)
      setShowFullScreenVideo(false)
      setShowFullScreenImage(false)
      setZoomedImageSrc(null)
    }
  }

  const handleNext = () => {
    if (currentStep < treatmentSteps.length - 1) {
      setCurrentStep(currentStep + 1)
      setProgress(0)
      setIsPlaying(false)
      setShowCompletion(false)
      setShowMobileDetails(false)
      setShowFullScreenVideo(false)
      setShowFullScreenImage(false)
      setZoomedImageSrc(null)
    }
  }

  const handleImageZoom = (imageSrc?: string) => {
    if (!imageSrc) return
    setZoomedImageSrc(imageSrc)
    setShowFullScreenImage(true)
  }

  const currentStepData = treatmentSteps[currentStep]

  const CompletionAnimation = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.6 }}
      className="absolute inset-0 bg-gradient-to-br from-blue-50 to-violet-100 rounded-2xl flex flex-col items-center justify-center z-10"
    >
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            opacity: 0,
            scale: 0,
            x: Math.random() * 400 - 200,
            y: Math.random() * 300 - 150,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [0, -50, -100],
          }}
          transition={{
            duration: 2,
            delay: i * 0.1,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 3,
          }}
        >
          <Sparkles className="text-violet-400 w-4 h-4" />
        </motion.div>
      ))}

      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-6"
      >
        <div className="relative">
          <Trophy className="w-20 h-20 text-violet-500" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute -top-2 -right-2"
          >
            <Star className="w-8 h-8 text-violet-400" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold font-saeada text-blue-900 mb-3">تهانينا!</h2>
        <p className="text-lg md:text-xl font-quicksand text-blue-800 mb-2">
          تم إكمال تدريب ليب بلاش بنجاح
        </p>
        <p className="text-base font-quicksand text-blue-700 mb-4">تم إنجاز جميع الخطوات</p>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mx-4">
          <p className="text-sm font-quicksand text-gray-600 mb-1">تدريب أُجري باستخدام</p>
          <h3 className="text-xl font-bold font-saeada text-brand-gradient">دليل ليب بلاش الاحترافي</h3>
          <p className="text-xs font-quicksand text-gray-500 mt-1">طريقة معتمدة • دمية سيليكون</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex gap-2 md:gap-3 mt-6 flex-wrap justify-center"
      >
        <div className="bg-green-500 text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold">
          20/20 خطوة
        </div>
        <div className="bg-blue-500 text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold">
          20 دقيقة
        </div>
        <div className="bg-purple-500 text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold">
          معتمد
        </div>
        <div className="bg-pink-500 text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold">
          احترافي
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8"
      >
        <Button
          onClick={handleReset}
          className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-bold rounded-full"
        >
          إعادة البدء
        </Button>
      </motion.div>
    </motion.div>
  )

  return (
    <div className="w-full max-w-7xl mx-auto p-2 md:p-4">
      <AnimatePresence>
        {showFullScreenVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black z-50 flex flex-col"
          >
            <div className="absolute top-4 left-4 z-10">
              <Button
                onClick={() => setShowFullScreenVideo(false)}
                className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-xs md:text-sm font-bold"
              >
                <ChevronLeft size={20} />
                العودة إلى الدليل
              </Button>
            </div>

            <div className="flex-1 flex items-center justify-center p-4">
              <div className="w-full max-w-6xl">
                <div style={{ padding: "56.25% 0 0 0", position: "relative" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1115956913?badge=0&autopause=0&player_id=0&app_id=58479"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                    title="درس الميكروبليدنغ للمبتدئات — أكاديمية e-lumy لجمال الرقمي"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-violet-50 p-4 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <h1 className="text-xl sm:text-2xl font-bold font-saeada text-gray-800">
                تدريب ليب بلاش
              </h1>
              <div className="flex flex-wrap gap-2 text-sm font-quicksand text-gray-600">
                <span>التدريب على دمية سيليكون</span>
                <span className="hidden sm:inline">•</span>
                <span>20 خطوة أساسية</span>
                <span className="hidden sm:inline">•</span>
                <span>تقنية احترافية</span>
                <span className="hidden sm:inline">•</span>
                <span>الديرموغراف مطلوب</span>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-xl sm:text-2xl font-bold font-saeada text-gray-800">
                {currentStep + 1}/{treatmentSteps.length}
              </span>
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 sm:px-4 sm:py-2 rounded-full">
                <Clock size={14} className="sm:w-4 sm:h-4" />
                <span className="text-sm sm:text-base font-semibold font-quicksand text-gray-700">20 دقيقة</span>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice Banner - Only show on first step */}
        {currentStep === 0 && (
          <div className="mx-2 md:mx-4 mb-4">
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <span className="text-amber-600 text-lg">⚠️</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-amber-800">
                    <strong>دمية سيليكون بشفاه مطلوبة</strong> - تُشترى بشكل منفصل
                  </p>
                  <p className="text-xs text-amber-700 mt-1">
                    يتطلّب تدريب ليب بلاش هذا دمية سيليكون تحتوي على منطقة الشفاه للتدرّب قبل العمل على عميلات حقيقيات.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Progress Bar Section */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-quicksand text-gray-600">تقدّم تدريب ليب بلاش</span>
            <span className="text-sm font-bold font-quicksand text-gray-800">
              {Math.round(((currentStep + 1) / treatmentSteps.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#000435] to-[#CF9FFF] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / treatmentSteps.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* Navigation Controls - Above content for better UX */}
        <div className="px-2 md:px-4 py-3 bg-gradient-to-r from-blue-50 to-violet-50 border-b border-gray-100">
          {/* Top Row - Navigation Buttons */}
          <div className="flex justify-center items-center mb-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <Button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                variant="outline"
                size="default"
                className="px-3 py-2 sm:px-4 sm:py-3 bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white border-none hover:from-[#000435]/90 hover:to-[#CF9FFF]/90 disabled:opacity-50 disabled:cursor-not-allowed font-quicksand text-sm sm:text-base shadow-lg disabled:opacity-30"
              >
                <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
              </Button>

              <span className="text-sm font-semibold font-saeada text-gray-700 px-2 hidden sm:block">
                الخطوة {currentStep + 1} من {treatmentSteps.length}
              </span>

              <Button
                onClick={handleNext}
                disabled={currentStep === treatmentSteps.length - 1}
                variant="outline"
                size="default"
                className="px-3 py-2 sm:px-4 sm:py-3 bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white border-none hover:from-[#000435]/90 hover:to-[#CF9FFF]/90 disabled:opacity-50 disabled:cursor-not-allowed font-quicksand text-sm sm:text-base shadow-lg disabled:opacity-30"
              >
                <ChevronRight size={18} className="sm:w-5 sm:h-5" />
              </Button>

              <Button
                onClick={handleReset}
                variant="outline"
                size="default"
                className="px-3 py-2 sm:px-4 sm:py-3 bg-white border-gray-300 hover:bg-gray-50 font-quicksand text-sm sm:text-base shadow-md"
              >
                <RotateCcw size={16} className="sm:w-4 sm:h-4" />
              </Button>
            </div>
          </div>

          {/* Bottom Row - Step Indicators */}
          <div className="flex justify-center">
            <div className="flex gap-1 md:gap-2 flex-wrap justify-center max-w-full">
              {treatmentSteps.map((step, index) => (
                <motion.button
                  key={step.id}
                  onClick={() => handleStepClick(index)}
                  className={`relative w-6 h-6 md:w-7 md:h-7 rounded-full transition-all duration-300 flex items-center justify-center text-xs font-bold font-quicksand flex-shrink-0 ${
                    index === currentStep
                      ? "bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white shadow-xl scale-110"
                      : index < currentStep
                        ? "bg-green-400 text-white shadow-lg"
                        : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                  }`}
                  whileHover={{ scale: index === currentStep ? 1.1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xs">{index + 1}</span>

                  {/* Checkmark for Completed Steps */}
                  {index < currentStep && (
                    <motion.div
                      className="absolute -top-1 -right-1 bg-green-600 rounded-full p-0.5 z-20 shadow-lg"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <CheckCircle size={6} className="w-2 h-2 text-white" />
                    </motion.div>
                  )}

                  {/* Current Step Indicator */}
                  {index === currentStep && (
                    <motion.div
                      className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 z-20 shadow-lg"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <div className="w-1 h-1 bg-gradient-to-r from-[#000435] to-[#CF9FFF] rounded-full animate-pulse" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area - Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-2 md:p-4">
          {/* Left Side - Text Content with Illustration Above (Hidden on mobile, visible on md and up) */}
          <div className="md:col-span-4 hidden md:flex flex-col justify-center">
            {/* Illustration Above Text Content */}
            {currentStepData.illustration && (
              <motion.div
                key={`illustration-${currentStep}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative w-full aspect-video rounded-xl overflow-hidden cursor-pointer mb-3 bg-white shadow-lg"
                onClick={() => handleImageZoom(currentStepData.illustration)}
              >
                <Image
                  src={currentStepData.illustration}
                  alt={`رسم توضيحي لـ ${currentStepData.title}`}
                  fill
                  style={{ objectFit: "contain" }}
                  className="hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </motion.div>
            )}

            {/* Text Content Below Illustration */}
            <motion.div
              key={`title-${currentStep}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-4 md:p-6 shadow-lg"
            >
              <h2 className="text-2xl md:text-3xl font-bold font-saeada text-gray-800 mb-2 md:mb-3 text-center md:text-left">
                {currentStepData.title}
              </h2>
              <div className="flex justify-center md:justify-start mb-3">
                <span className="inline-block px-3 py-1 md:px-4 md:py-2 bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white rounded-full text-sm md:text-base font-bold font-quicksand">
                  {currentStepData.duration}
                </span>
              </div>
              <p className="text-sm md:text-base font-quicksand text-gray-600 leading-relaxed text-center md:text-left">
                {currentStepData.description}
              </p>
            </motion.div>
          </div>

          {/* Right Side - Main Video/Image Content (Order changed for mobile) */}
          <div className="md:col-span-8 order-first md:order-none">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStepData.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-full aspect-video bg-gradient-to-br from-blue-50 to-violet-50 rounded-2xl overflow-hidden shadow-lg"
                >
                  {currentStepData.video ? (
                    <div className="relative w-full h-full">
                      <iframe
                        key={currentStepData.video}
                        className="w-full h-full"
                        src={currentStepData.video}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                        allowFullScreen
                        loading="eager"
                        onLoad={(e) => {
                          const target = e.target as HTMLIFrameElement;
                          target.parentElement?.querySelector('.loading-spinner')?.classList.add('hidden');
                        }}
                      />
                      <div className="loading-spinner absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-50 to-violet-50">
                        <Image
                          src="/loading-spinner.png"
                          alt="جارٍ التحميل..."
                          width={50}
                          height={50}
                          className="animate-spin"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

  
        {/* Full Screen Image Modal */}
        <AnimatePresence>
          {showFullScreenImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
              onClick={() => {setShowFullScreenImage(false); setZoomedImageSrc(null);} }
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="relative max-w-4xl max-h-full"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => {setShowFullScreenImage(false); setZoomedImageSrc(null);} }
                  className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200"
                >
                  <X size={32} />
                </button>
                <Image
                  src={zoomedImageSrc || currentStepData.image || "/placeholder.svg"}
                  alt={currentStepData.title}
                  width={800}
                  height={600}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                />
                <div className="absolute -bottom-16 left-0 right-0 text-center">
                  <h3 className="text-white text-lg font-semibold">{currentStepData.title}</h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
