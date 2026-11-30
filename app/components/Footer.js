import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.title}>นริศ ทองเจริญ</p>
      <address className={styles.info}>
        นักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ
        <br />
        อีเมล: <a href="mailto:69319010015@bncc.ac.th">69319010015@bncc.ac.th</a>
      </address>
      <p className={styles.info}>© 2569 สงวนลิขสิทธิ์</p>
    </footer>
  );
}