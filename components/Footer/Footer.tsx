import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Fedas Pavlo</p>
          <p>
            Contact us:&nbsp;
            <a href="mailto:pavlofedas25@gmail.com">
              pavlofedas25@gmail.com 
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}