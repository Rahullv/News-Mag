import image from "../assets/news-woodn-dice-depicting-letters-bundle-small-newspapers-leaning-left-dice-34802664.webp";

export default function NewsItem({ title, description, src, url }) {
  return (
    <div
      className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2 animate__animated animate__fadeInUp"
      style={{ maxWidth: "345px" }}
    >
      <img
        src={src ? src : image}
        style={{ height: "200px", width: "330px" }}
        className="card-img-top"
        alt="news"
      />

      <div className="card-body">
        <h5 className="card-title">{title ? title.slice(0, 50) : "No Title Available"}</h5>
        <p className="card-text">
          {description ? description.slice(0, 90) : "Description not available"}
        </p>
        <a href={url} target="_blank" className="btn btn-primary">
          Read More
        </a>
      </div>
    </div>
  );
}
