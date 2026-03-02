import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MaafWebsite() {
  const [noScale, setNoScale] = useState(1);
  const [yesScale, setYesScale] = useState(1);
  const [showMemories, setShowMemories] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [playMusic, setPlayMusic] = useState(false);
  const [openLetter, setOpenLetter] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (playMusic && audioRef.current) {
      audioRef.current.play();
    }
  }, [playMusic]);

  const handleNo = () => {
    if (noScale > 0.1) {
      setNoScale((prev) => prev - 0.15);
      setYesScale((prev) => prev + 0.15);
    }
  };

  const handleYes = () => {
    setShowMemories(true);
    setPlayMusic(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* =============================
     GANTI FOTO DI SINI AJA 👇
     Simpan foto di folder: public/
     Contoh: public/foto1.jpg
  ============================== */

  const memories = [
    {
      img: "/foto1.jpg",
      text: "Momen sewaktu kita memulai hubungan 🤍",
    },
    {
      img: "/foto2.jpg",
      text: "Ini waktu kamu mulai ke Bandung lagi 😆",
    },
    {
      img: "/foto3.jpg",
      text: "Momen kita jalan, ke klinik sama rebahan dan kamu wisuda 💕",
    },
    {
      img: "/foto4.jpg",
      text: "Ini foto kita jalan-jalan ke alam-alam, bonus pas aku cukur 🥺",
    },
    {
      img: "/foto5.jpg",
      text: "Ini sewaktu aku ke JKT dan aku mau terus bikin cerita bareng kamu ✨",
    },
  ];

  const isLetterSlide = currentSlide === memories.length;

  const nextSlide = () => {
    if (currentSlide < memories.length) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-rose-200 to-pink-400 flex flex-col items-center relative overflow-hidden">

      {/* Floating Hearts */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "-10%", opacity: 0.8 }}
          transition={{ duration: 10 + i, repeat: Infinity }}
          className="absolute text-pink-500 text-xl"
          style={{ left: `${Math.random() * 100}%` }}
        >
          💕
        </motion.div>
      ))}

      <audio
        ref={audioRef}
        loop
        src="/lagukita.mp3"
      />

      {!showMemories ? (
        <div className="flex flex-col items-center justify-center flex-1 text-center px-6 z-10">
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-5xl font-extrabold text-white drop-shadow-lg mb-10"
          >
            Maaf ya, bujuk dan minta maap nya telat, Kamu mau maafin aku nggak? 🥺💖
          </motion.h1>

          <div className="flex gap-10 items-center">
            {noScale > 0.1 && (
              <motion.button
                onClick={handleNo}
                animate={{ scale: noScale }}
                className="bg-white/80 backdrop-blur px-6 py-3 rounded-2xl shadow-lg text-lg"
              >
                No 😤
              </motion.button>
            )}

            <motion.button
              onClick={handleYes}
              animate={{ scale: yesScale }}
              className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-10 py-5 rounded-3xl shadow-2xl text-2xl font-bold"
            >
              Yes 🤍
            </motion.button>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-2xl px-6 py-16 text-center z-10">

          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold text-white drop-shadow-lg mb-12"
          >
            Masih inget moment ini ga hehe 🤍
          </motion.h1>

          <div className="relative flex items-center justify-center">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative bg-white rounded-3xl shadow-2xl p-6 w-[90%]"
            >

              {/* MEMORY SLIDES */}
              {!isLetterSlide && (
                <>
                  <img
                    src={memories[currentSlide].img}
                    alt="memory"
                    className="w-full h-[320px] object-cover rounded-2xl shadow-xl"
                  />

                  <p className="mt-6 text-xl text-gray-700 font-medium">
                    {memories[currentSlide].text}
                  </p>
                </>
              )}

              {/* LETTER SLIDE */}
              {isLetterSlide && (
                <div className="flex flex-col items-center justify-center py-16">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setOpenLetter(!openLetter)}
                    className="relative w-80 h-52 cursor-pointer"
                    style={{ perspective: 1200 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white to-rose-100 rounded-2xl shadow-2xl border border-rose-200"></div>

                    <motion.div
                      animate={{ rotateX: openLetter ? -180 : 0 }}
                      transition={{ duration: 0.9 }}
                      style={{ transformOrigin: "top" }}
                      className="absolute top-0 left-0 w-full h-1/2"
                    >
                      <div
                        className="w-full h-full"
                        style={{
                          clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                          background: "linear-gradient(to bottom, #fb7185, #f43f5e)",
                          borderTopLeftRadius: "1rem",
                          borderTopRightRadius: "1rem",
                        }}
                      ></div>
                    </motion.div>

                    <motion.div
                      animate={{ scale: openLetter ? 0 : 1 }}
                      transition={{ duration: 0.4 }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-rose-500 rounded-full shadow-lg flex items-center justify-center text-white text-xl"
                    >
                      💖
                    </motion.div>
                  </motion.div>

                  <p className="mt-8 text-lg text-gray-700">
                    Klik amplopnya ya 💌
                  </p>
                </div>
              )}

              {/* LETTER CONTENT */}
              <AnimatePresence>
                {isLetterSlide && openLetter && (
                  <motion.div
                    initial={{ opacity: 0, y: 80, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mt-10 bg-gradient-to-b from-white to-rose-50 rounded-3xl p-10 shadow-2xl border border-rose-200"
                  >
                    <div className="text-3xl mb-6">✨💕✨</div>

                    <h2 className="text-2xl font-bold text-pink-600 mb-4">
                      Untuk Kamu 🤍
                    </h2>

                    <p className="text-gray-700 leading-relaxed">
                      Aku tahu aku nggak sempurna, banyak salah dan selalu bikin kamu sedih.
                      Aku juga tau hubungan LDR ini berat, banyak rindu dan nggak bisa sering ketemu.
                      Tapi aku tau kamu itu perempuan yang kuat, kamu pasti bisa lewati semua ini.
                      Kita udah jalanin banyak hal bareng, dari yang manis sampai yang pahit, dan aku bersyukur banget punya kamu di hidup aku.
                      Aku minta maaf karena ga selalu bisa jadi yang terbaik buat kamu.
                      Satu hal yang selalu pasti... aku sayang kamu.
                      Terima kasih sudah mau bertahan.
                      Aku janji akan terus belajar jadi lebih baik buat kamu.
                      Semoga kamu bisa maafin aku, dan kita bisa terus bikin cerita indah bareng-bareng. 💖
                    </p>

                    <p className="mt-6 font-semibold text-pink-500">
                      Kalo kamu maafin aku, chat aku "Aku maafin ya, kita belajar sama-sama lagi, Love u" 💖
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* NAVIGATION */}
              <div className="flex justify-between mt-8">
                <button
                  onClick={prevSlide}
                  className="bg-gray-200 px-4 py-2 rounded-xl shadow"
                >
                  ⬅ Prev
                </button>
                <button
                  onClick={nextSlide}
                  className="bg-pink-500 text-white px-4 py-2 rounded-xl shadow"
                >
                  Next ➡
                </button>
              </div>

            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
