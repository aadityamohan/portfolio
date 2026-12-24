import Barcode from "./Barcode";

const lines = [
  ["Phone", "+91 70118 08985", "tel:+917011808985"],
  ["LinkedIn", "in/aadityaamohan", "https://www.linkedin.com/in/aadityaamohan/"],
  ["GitHub", "aadityamohan", "https://github.com/aadityamohan"],
];

export default function Contact() {
  return (
    <footer id="contact" className="contact torn-top">
      <h2>Email me.</h2>
      <a className="contact-mail" href="mailto:mohanaaditya@gmail.com">mohanaaditya<wbr />@gmail.com</a>
      <div className="contact-foot">
        <ul>
          {lines.map(([label, value, href]) => (
            <li key={label}>
              <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
                <span>{label}</span>
                <b>{value}</b>
              </a>
            </li>
          ))}
        </ul>
        <div>
          <Barcode text="Aaditya Mohan" />
          <p>Aaditya Mohan. Noida, India. B.Tech in Computer Science, AKTU, 2024.</p>
        </div>
      </div>
    </footer>
  );
}
