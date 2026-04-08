export default function VapeSurveyWebsite() {
  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')] bg-cover bg-center text-white font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
      <div className="relative z-10">
      <HomePage />
    </div>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

function HomePage() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      question: "ما هو عمرك؟",
      options: ["أقل من 15", "15 - 17", "18 - 22", "أكثر من 22"]
    },
    {
      question: "ما هو جنسك؟",
      options: ["ذكر", "أنثى"]
    },
    {
      question: "هل سبق لك تجربة الفاب؟",
      options: ["نعم", "لا"]
    },
    {
      question: "كم مرة تستعمل الفاب؟",
      options: ["يوميا", "أسبوعيا", "نادرا", "لا أستعمله"]
    },
    {
      question: "ما السبب الرئيسي لاستعمال الفاب؟",
      options: ["التجربة", "الأصدقاء", "تقليل التدخين", "الفضول"]
    },
    {
      question: "هل تعرف أضرار الفاب؟",
      options: ["نعم جيدا", "بعض الشيء", "لا أعرف"]
    },
    {
      question: "هل تؤثر الإعلانات على رأيك حول الفاب؟",
      options: ["نعم", "لا", "أحيانا"]
    },
    {
      question: "هل تعتقد أن الفاب أقل ضررا من السجائر؟",
      options: ["نعم", "لا", "لا أعرف"]
    },
    {
      question: "هل سبق وأن نصحك شخص بعدم استعمال الفاب؟",
      options: ["نعم", "لا"]
    },
    {
      question: "هل تنصح أصدقاءك باستعمال الفاب؟",
      options: ["نعم", "لا", "ربما"]
    }
  ];

  const suggestions = {
    "أقل من 15": "من الأفضل الابتعاد عن الفاب لأنه قد يؤثر على الصحة والتركيز.",
    "15 - 17": "حاول معرفة الأضرار الصحية قبل التفكير في استعمال الفاب.",
    "18 - 22": "الوعي الصحي مهم جدا خاصة مع انتشار الفاب بين الشباب.",
    "أكثر من 22": "من الجيد دائما التفكير في العادات الصحية الأفضل.",
    "ذكر": "حافظ على صحتك ومارس الرياضة بشكل منتظم.",
    "أنثى": "الصحة مهمة جدا، تجنبي أي عادة قد تؤثر عليك مستقبلا.",
    "نعم": "حاول دائما معرفة المخاطر واتخاذ قرارات صحية.",
    "لا": "هذا جيد، حاول الاستمرار في تجنب العادات الضارة.",
    "يوميا": "الاستعمال اليومي قد يزيد من المخاطر الصحية.",
    "أسبوعيا": "حتى الاستعمال الأسبوعي قد يكون له تأثير سلبي.",
    "نادرا": "رغم أن الاستعمال نادر، من الأفضل تجنبه تماما.",
    "لا أستعمله": "رائع، الاستمرار في عدم استعماله أفضل لصحتك.",
    "التجربة": "ليس كل ما يتم تجربته يكون مفيدا أو آمنا.",
    "الأصدقاء": "لا تدع ضغط الأصدقاء يؤثر على قراراتك الصحية.",
    "تقليل التدخين": "يمكن طلب نصائح صحية أفضل للإقلاع عن التدخين.",
    "الفضول": "الفضول طبيعي لكن من الأفضل معرفة المخاطر أولا.",
    "نعم جيدا": "هذا ممتاز، الوعي يساعد على اتخاذ قرارات أفضل.",
    "بعض الشيء": "يمكنك قراءة المزيد حول أضرار الفاب لتكوين فكرة أوضح.",
    "لا أعرف": "من المهم معرفة التأثيرات الصحية قبل أي قرار.",
    "أحيانا": "الإعلانات قد تؤثر بدون أن نشعر بذلك.",
    "لا أعرف": "من الأفضل البحث أكثر قبل تكوين رأي نهائي.",
    "ربما": "من الأفضل دائما تشجيع الأصدقاء على العادات الصحية."
  };

  const handleAnswer = (answer) => {
    const updated = { ...answers, [step]: answer };
    setAnswers(updated);

    setTimeout(() => {
      if (step < questions.length - 1) {
        setStep(step + 1);
      } else {
        setStep(step + 1);
      }
    }, 500);
  };

  if (!started) {
    return (
      <div className="flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 80 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, type: "spring", stiffness: 80 }}
          className="max-w-2xl w-full"
        >
          <Card className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] shadow-[0_0_60px_rgba(168,85,247,0.35)] overflow-hidden">
            <CardContent className="p-10 text-center space-y-6">
              <motion.img
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118"
                alt="توعية"
                className="w-full h-64 object-cover rounded-3xl mb-6 shadow-2xl"
              />
              <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">استجواب حول الفاب</h1>
              <p className="text-lg text-gray-300 leading-8">
                هذا الموقع عبارة عن استجواب بسيط لمعرفة آراء الناس حول الفاب، أسباب استعماله، ومدى معرفة الناس بأضراره الصحية.
              </p>
              <Button
                onClick={() => setStarted(true)}
                className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-6 rounded-2xl"
              >
                بدأ الاستجواب
              </Button>
              <p className="text-xs text-gray-400 pt-8">
                created by Ayman taha & Soufiane & Bilal
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (step >= questions.length) {
    const yesCount = Object.values(answers).filter((a) => a === "نعم").length;
    const noCount = Object.values(answers).filter((a) => a === "لا").length;

    return (
      <div className="flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-3xl w-full"
        >
          <Card className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] shadow-[0_0_60px_rgba(168,85,247,0.35)] overflow-hidden">
            <CardContent className="p-10 space-y-8">
              <h2 className="text-3xl font-bold text-center">الإحصائيات النهائية</h2>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>إجابات نعم</span>
                    <span>{yesCount}</span>
                  </div>
                  <Progress value={(yesCount / 10) * 100} className="h-4" />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span>إجابات لا</span>
                    <span>{noCount}</span>
                  </div>
                  <Progress value={(noCount / 10) * 100} className="h-4" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                {Object.entries(answers).map(([index, answer]) => (
                  <div
                    key={index}
                    className="bg-white/10 rounded-2xl p-4 border border-white/10"
                  >
                    <p className="font-bold mb-2">{questions[index].question}</p>
                    <p className="text-purple-300">الإجابة: {answer}</p>
                    <p className="text-sm text-gray-300 mt-2">
                      {suggestions[answer] || "شكرا على مشاركتك في الاستجواب."}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-center text-xs text-gray-400 pt-6">
                created by Ayman taha & Soufiane & Bilal
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-6">
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 150, rotateY: 20, scale: 0.85 }}
        animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
        exit={{ opacity: 0, x: -150, rotateY: -20, scale: 0.85 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 70 }}
        className="max-w-2xl w-full"
      >
        <Card className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] shadow-[0_0_60px_rgba(168,85,247,0.35)] overflow-hidden">
          <CardContent className="p-10 space-y-8 text-center">
            <div>
              <p className="text-sm text-purple-300 mb-3">
                السؤال {step + 1} من {questions.length}
              </p>
              <Progress value={((step + 1) / questions.length) * 100} className="h-4 mb-6 rounded-full overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.4)]" />
              <h2 className="text-3xl font-bold">{questions[step].question}</h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {questions[step].options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="bg-gradient-to-r from-purple-600 via-pink-500 to-purple-700 hover:scale-105 transition-all duration-300 rounded-2xl py-6 text-lg shadow-[0_0_25px_rgba(168,85,247,0.5)] border border-white/10"
                >
                  {option}
                </Button>
              ))}
            </div>

            <p className="text-sm text-gray-300 italic">
              {suggestions[answers[step]] || "اختر الجواب الذي يناسبك."}
            </p>

            <p className="text-xs text-gray-400 pt-6">
              created by Ayman taha & Soufiane & Bilal
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
