
import { motion } from "motion/react";

const photos = [
  {
    src: "/images/photo-01.jfif",
    caption: "Cute umbrella Ms. Mary Poppins",
    rotation: "-3deg",
  },
  {
    src: "/images/photo-10.jpg",
    caption: "I mean look at that smile, so cuteeee",
    rotation: "2deg",
  },
  {
    src: "/images/photo-08.jfif",
    caption: "face card never fails to make me smile",
    rotation: "-2deg",
  },
  {
    src: "/images/photo-04.jfif",
    caption: "yunjin?!?!",
    rotation: "3deg",
  },
  {
    src: "/images/photo-06.jfif",
    caption: "tribute ng District 4 Guadalupe",
    rotation: "-1deg",
  },
  {
    src: "/images/photo-07.jfif",
    caption: "kulang na lang ng cap flight stewardess ka na",
    rotation: "-1deg",
  }
];

function Gallery() {
  return (
    <section id="memories" className="gallery-section">
      <span className="section-label">CUTIE PATOOTIE</span>

      <h2>Pictures I find you cute</h2>

      <p className="gallery-description">
        Pictures that showcase how adorable and beautiful you are to me.
      </p>

      <div className="photo-grid">
        {photos.map((photo, index) => (
          <motion.article
            key={photo.src}
            className="polaroid"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ y: -6, rotate: 0 }}
            style={{ "--rotation": photo.rotation }}
          >
            <img src={photo.src} alt={photo.caption} />

            <p>{photo.caption}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
