
const bookPages = [
    {
      id: 0,
      title: "Kapak",
      content: `
        <div class="cover-page" style="text-align: center; padding: 40px 0;">
          <h1 style="font-size: 3rem; color: #2563eb; margin-bottom: 20px;">Yapay Zeka ve Gelecek</h1>
          <h2 style="font-size: 1.5rem; color: #475569;">Etkileşimli E-Kitap</h2>
          <div style="margin-top: 50px;">
             <p class="author">Yazar: AI Asistanı</p>
             <p>2024</p>
          </div>
        </div>
      `,
      type: "cover",
      hasPopup: "agreement"
    },
    {
      id: 1,
      title: "İçindekiler",
      content: `
        <div class="toc-page">
          <h2>İçindekiler</h2>
          <ul style="list-style: none; padding: 0;">
            <li style="padding: 15px; border-bottom: 1px solid #eee;"><strong>Bölüm 1:</strong> Yapay Zeka Temelleri</li>
            <li style="padding: 15px; border-bottom: 1px solid #eee;"><strong>Bölüm 2:</strong> Makine Öğrenmesi</li>
            <li style="padding: 15px; border-bottom: 1px solid #eee;"><strong>Bölüm 3:</strong> Etik ve Güvenlik</li>
          </ul>
        </div>
      `,
      type: "toc",
      hasPopup: "toc_guide"
    },
    {
      id: 2,
      title: "Bölüm 1: Giriş",
      content: `
        <h2>Bölüm 1: Yapay Zeka Nedir?</h2>
        <p>Yapay zeka (YZ), insan zekasını taklit eden ve topladığı bilgilere göre kendisini yineleyebilen sistemlerdir.</p>
        <p>Bu bölümde yapay zekanın tarihçesini ve temel kavramlarını öğreneceğiz.</p>
        <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" alt="AI Brain" style="width: 100%; border-radius: 8px; margin: 20px 0;">
      `,
      type: "chapter_start",
      hasPopup: "chapter_intro",
      chapterMeta: {
        title: "Bölüm 1",
        objectives: [
          "Yapay zeka tanımını kavramak",
          "YZ tarihçesini öğrenmek",
          "Temel kullanım alanlarını tanımak"
        ]
      }
    },
    {
      id: 3,
      title: "YZ Tarihçesi",
      content: `
        <h3>Kısa Tarihçe</h3>
        <p>1950'lerde Alan Turing'in "Makineler düşünebilir mi?" sorusuyla başlayan süreç, günümüzde Generative AI (Üretken YZ) noktasına kadar gelmiştir.</p>
        <p>1997'de Deep Blue'nun Kasparov'u yenmesi önemli bir dönüm noktasıdır.</p>
      `
    },
    {
      id: 4,
      title: "YZ Türleri",
      content: `
        <h3>Dar ve Genel YZ</h3>
        <p>Dar YZ (Weak AI), belirli bir görevi yapmak için tasarlanmıştır. Siri, Alexa, Satranç motorları buna örnektir.</p>
        <p>Genel YZ (Strong AI), insan zekasına eşdeğer veya onu aşan, her türlü zihinsel görevi başarabilen teorik sistemlerdir.</p>
      `,
      quiz: {
        id: "q1",
        type: "true_false",
        question: "Siri ve Alexa, Genel YZ (Strong AI) örnekleridir.",
        correctAnswer: false,
        feedback: {
          correct: "Tebrikler! Siri ve Alexa belirli görevler için tasarlandığından Dar YZ örneğidir.",
          incorrect: "Yanlış. Siri ve Alexa sadece belirli komutları yerine getirebildikleri için Dar YZ (Weak AI) sınıfına girerler."
        },
        backupQuestion: {
          id: "q1_backup",
          type: "multiple_choice",
          question: "Aşağıdakilerden hangisi Dar YZ örneğidir?",
          options: ["İnsan gibi düşünen robot", "Satranç yazılımı", "Duygusal zekaya sahip makine", "Bilim kurgu robotları"],
          correctAnswer: 1, // 0-based index
          feedback: {
              correct: "Doğru! Satranç yazılımı sadece satranç oynamak için özelleşmiştir.",
              incorrect: "Yanlış. Satranç yazılımı belirli bir göreve odaklıdır."
          }
        }
      }
    },
    {
      id: 5,
      title: "Makine Öğrenmesi",
      content: `
        <h2>Makine Öğrenmesi (Machine Learning)</h2>
        <p>Makine öğrenmesi, bilgisayarların açıkça programlanmadan verilerden öğrenmesini sağlayan algoritmaların genel adıdır.</p>
      `
    },
    {
      id: 6,
      title: "Derin Öğrenme",
      content: `
        <h3>Derin Öğrenme (Deep Learning)</h3>
        <p>İnsan beynindeki nöron ağlarını taklit eden yapay sinir ağlarını kullanır.</p>
        <p>Görüntü işleme, doğal dil işleme gibi alanlarda devrim yaratmıştır.</p>
      `,
      quiz: {
        id: "q2",
        type: "multiple_choice",
        question: "Derin öğrenme neyi taklit eder?",
        options: ["Bilgisayar işlemcisini", "İnsan sinir ağlarını", "Sabit disk yapısını", "İnternet ağını"],
        correctAnswer: 1,
        feedback: {
          correct: "Doğru! Derin öğrenme, biyolojik nöronlardan esinlenen yapay sinir ağlarını kullanır.",
          incorrect: "Yanlış. Derin öğrenme insan beynindeki nöron yapısını (sinir ağlarını) taklit eder."
        }
      }
    },
    {
      id: 7,
      title: "Etik Sorunlar",
      content: `
        <h2>Etik ve Güvenlik</h2>
        <p>Yapay zeka geliştikçe mahremiyet, önyargı (bias) ve işsizlik gibi etik sorunlar da tartışılmaktadır.</p>
      `,
      quiz: {
        id: "q3",
        type: "fill_blank",
        question: "Yapay zeka algoritmalarının veri setindeki insan hatalarını yansıtmasına _____ denir.",
        correctAnswer: "önyargı", // case insensitive check
        feedback: {
          correct: "Harika! Önyargı (bias), veriden kaynaklı önemli bir sorundur.",
          incorrect: "Cevap 'Önyargı' (veya Bias) olmalıydı."
        }
      }
    },
    {
      id: 8,
      title: "Gelecek Vizyonu",
      content: `
        <h3>Gelecekte Bizi Ne Bekliyor?</h3>
        <p>Sağlık, eğitim ve ulaşım sektörlerinde büyük dönüşümler beklenmektedir.</p>
      `,
      quiz: {
          id: "q4",
          type: "open_ended",
          question: "Yapay zekanın eğitimde nasıl bir fayda sağlayabileceğini kısaca açıklayın.",
          correctKeywords: ["kişiselleştirilmiş", "hız", "öğrenme", "öğretmen", "analiz"],
          feedback: {
              correct: "Güzel bir bakış açısı. Kişiselleştirilmiş öğrenme en büyük avantajlardan biridir.",
              incorrect: "Cevabınız yeterli anahtar kelimeleri içermiyor. Kişiselleştirilmiş öğrenme ve analiz vurgusu önemli."
          }
      }
    },
    {
      id: 9,
      title: "Değerlendirme",
      content: `
        <h2>Ünite Sonu Değerlendirmesi</h2>
        <p>Lütfen bu üniteyi ne kadar anladığınızı değerlendirin.</p>
        <div style="text-align: center; margin-top: 50px;">
           <button onclick="window.location.reload()">Sayfayı Yenile</button>
        </div>
      `,
      type: "assessment",
      hasPopup: "self_assessment"
    },
    {
      id: 10,
      title: "Analitik Raporu",
      content: `
        <h2>Öğrenme Analitikleri Paneli</h2>
        <p>Aşağıda öğrenme sürecinize dair veriler yer almaktadır.</p>
        <div id="analytics-dashboard">
            <!-- Charts will be injected here -->
            <div class="dashboard-grid">
                <div class="stat-card">
                    <h4>Toplam Etkileşim</h4>
                    <p class="stat-value" id="stat-interactions">0</p>
                </div>
                <div class="stat-card">
                    <h4>Başarı Oranı</h4>
                    <p class="stat-value" id="stat-success">0%</p>
                </div>
                <div class="stat-card">
                    <h4>Ünite Puanı</h4>
                    <p class="stat-value" id="stat-unit">-/5</p>
                </div>
            </div>

            <div style="display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 40px;">
                 <div style="flex: 1; min-width: 300px; height: 300px;">
                    <canvas id="timeChart"></canvas>
                 </div>
                 <div style="flex: 1; min-width: 300px; height: 300px;">
                    <canvas id="scoreChart"></canvas>
                 </div>
            </div>

            <h3>Geri Bildirim</h3>
            <textarea class="feedback-input" placeholder="Deneyiminizi buraya yazın..."></textarea>
            <button onclick="alert('Teşekkürler!')">Gönder</button>
        </div>
      `,
      type: "dashboard"
    }
  ];
