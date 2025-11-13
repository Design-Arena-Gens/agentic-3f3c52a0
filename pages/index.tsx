import { useState, useEffect } from 'react'
import Head from 'next/head'

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0)
  const [progress, setProgress] = useState(0)

  const scenes = [
    {
      title: "बिग बैंग से पहले क्या था?",
      subtitle: "What Before Big Bang?",
      duration: 60,
      content: "क्या आपने कभी सोचा है कि बिग बैंग से पहले क्या था? आज हम इस रहस्य को सुलझाने की कोशिश करेंगे।",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      title: "समय की शुरुआत",
      subtitle: "The Beginning of Time",
      duration: 90,
      content: "13.8 अरब साल पहले बिग बैंग हुआ था। लेकिन उससे पहले? वैज्ञानिक कहते हैं कि समय और स्थान भी बिग बैंग के साथ शुरू हुए।",
      background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      title: "क्वांटम फ्लक्चुएशन",
      subtitle: "Quantum Fluctuations",
      duration: 90,
      content: "कुछ वैज्ञानिकों का मानना है कि क्वांटम फ्लक्चुएशन से हमारा ब्रह्मांड बना। शून्य में भी ऊर्जा होती है।",
      background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    {
      title: "मल्टीवर्स थ्योरी",
      subtitle: "Multiverse Theory",
      duration: 90,
      content: "मल्टीवर्स थ्योरी कहती है कि हमारा ब्रह्मांड अकेला नहीं है। अनगिनत ब्रह्मांड हो सकते हैं।",
      background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    },
    {
      title: "शाश्वत मुद्रास्फीति",
      subtitle: "Eternal Inflation",
      duration: 90,
      content: "शाश्वत मुद्रास्फीति का सिद्धांत बताता है कि ब्रह्मांड लगातार फैल रहे हैं और नए ब्रह्मांड बन रहे हैं।",
      background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
    {
      title: "साइक्लिक मॉडल",
      subtitle: "Cyclic Model",
      duration: 90,
      content: "कुछ वैज्ञानिक मानते हैं कि ब्रह्मांड एक चक्र में है - बिग बैंग, विस्तार, फिर बिग क्रंच, और फिर से बिग बैंग।",
      background: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)"
    },
    {
      title: "स्ट्रिंग थ्योरी",
      subtitle: "String Theory",
      duration: 90,
      content: "स्ट्रिंग थ्योरी के अनुसार, बिग बैंग से पहले 11 आयामों वाला एक अलग ब्रह्मांड हो सकता था।",
      background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"
    },
    {
      title: "क्वांटम ग्रेविटी",
      subtitle: "Quantum Gravity",
      duration: 90,
      content: "क्वांटम ग्रेविटी का सिद्धांत बताता है कि बिग बैंग से पहले एक क्वांटम फोम की स्थिति थी।",
      background: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"
    },
    {
      title: "दार्शनिक प्रश्न",
      subtitle: "Philosophical Question",
      duration: 90,
      content: "यह केवल विज्ञान का नहीं, बल्कि दर्शन का भी प्रश्न है। 'कुछ नहीं' से 'कुछ' कैसे आया?",
      background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)"
    },
    {
      title: "निष्कर्ष",
      subtitle: "Conclusion",
      duration: 60,
      content: "बिग बैंग से पहले क्या था, यह अभी भी विज्ञान का सबसे बड़ा रहस्य है। शायद हम कभी नहीं जान पाएंगे, या शायद भविष्य में नई खोज हो।",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    }
  ]

  useEffect(() => {
    const totalDuration = scenes.reduce((acc, scene) => acc + scene.duration, 0)
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + (100 / (totalDuration * 10))
        if (newProgress >= 100) {
          clearInterval(interval)
          return 100
        }
        return newProgress
      })
    }, 100)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const totalDuration = scenes.reduce((acc, scene) => acc + scene.duration, 0)
    let elapsed = 0

    const sceneInterval = setInterval(() => {
      elapsed += 1
      let cumulativeDuration = 0

      for (let i = 0; i < scenes.length; i++) {
        cumulativeDuration += scenes[i].duration
        if (elapsed < cumulativeDuration) {
          setCurrentScene(i)
          break
        }
      }

      if (elapsed >= totalDuration) {
        clearInterval(sceneInterval)
      }
    }, 1000)

    return () => clearInterval(sceneInterval)
  }, [])

  const currentSceneData = scenes[currentScene]

  return (
    <>
      <Head>
        <title>बिग बैंग से पहले क्या था? | What Before Big Bang in Hindi</title>
        <meta name="description" content="10 minute video about what happened before the Big Bang in Hindi" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            flex: 1,
            background: currentSceneData.background,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 20px',
            transition: 'background 1s ease-in-out',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
            pointerEvents: 'none'
          }} />

          <div style={{
            maxWidth: '1200px',
            width: '100%',
            zIndex: 1,
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: 'clamp(2rem, 8vw, 5rem)',
              fontWeight: 'bold',
              marginBottom: '20px',
              textShadow: '2px 2px 20px rgba(0,0,0,0.5)',
              animation: 'fadeIn 1s ease-in'
            }}>
              {currentSceneData.title}
            </div>

            <div style={{
              fontSize: 'clamp(1.2rem, 4vw, 2.5rem)',
              marginBottom: '40px',
              opacity: 0.9,
              textShadow: '1px 1px 10px rgba(0,0,0,0.5)',
              animation: 'fadeIn 1.5s ease-in'
            }}>
              {currentSceneData.subtitle}
            </div>

            <div style={{
              fontSize: 'clamp(1rem, 3vw, 1.8rem)',
              lineHeight: '1.8',
              maxWidth: '900px',
              margin: '0 auto',
              padding: '30px',
              background: 'rgba(0,0,0,0.3)',
              borderRadius: '20px',
              backdropFilter: 'blur(10px)',
              textShadow: '1px 1px 5px rgba(0,0,0,0.5)',
              animation: 'fadeIn 2s ease-in'
            }}>
              {currentSceneData.content}
            </div>
          </div>

          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            right: '20px',
            zIndex: 2
          }}>
            <div style={{
              background: 'rgba(0,0,0,0.5)',
              padding: '15px 20px',
              borderRadius: '10px',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}>
              <div style={{ fontSize: '14px', minWidth: '120px' }}>
                Scene {currentScene + 1} / {scenes.length}
              </div>
              <div style={{
                flex: 1,
                height: '8px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #00f2fe, #4facfe)',
                  transition: 'width 0.1s linear',
                  borderRadius: '4px'
                }} />
              </div>
              <div style={{ fontSize: '14px', minWidth: '100px', textAlign: 'right' }}>
                {Math.floor(progress)}% Complete
              </div>
            </div>
          </div>

          <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            background: 'rgba(0,0,0,0.7)',
            padding: '10px 20px',
            borderRadius: '20px',
            backdropFilter: 'blur(10px)',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div style={{
              width: '8px',
              height: '8px',
              background: '#ff0000',
              borderRadius: '50%',
              animation: 'pulse 2s infinite'
            }} />
            LIVE - 10 Min Video
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }
        `}</style>
      </main>
    </>
  )
}
