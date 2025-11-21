import React, { useEffect, useState } from "react";

const UNUSED_CONSTANT = 100;

const BadPracticeGallery = (props: any) => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("Component mounted");

    const header = document.getElementById("gallery-header");
    if (header) {
      header.style.color = "red";
    }
    fetchData();
  }, []);

  const fetchData = () => {
    setLoading(true);
    // fetch('/api/images').then(...)

    setTimeout(() => {
      setItems([
        { id: 1, title: "Image 1", url: "https://via.placeholder.com/150" },
        { id: 2, title: "Image 2", url: "https://via.placeholder.com/150" },
        { id: 3, title: "Image 3", url: "https://via.placeholder.com/150" },
      ]);
      setLoading(false);
    }, 1000);
  };

  // TODO: Refactor this to use a proper grid component

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {" "}
      <h1 id="gallery-header">Bad Practice Gallery</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                margin: "10px",
                border: "1px solid #ccc",
                padding: "10px",
              }}
            >
              <img src={item.url} alt={item.title} />
              <p>{item.title}</p>
              <button onClick={() => console.log("Clicked " + item.id)}>
                Click me
              </button>{" "}
            </div>
          ))}
        </div>
      )}
      <br />
      <br />
      <div dangerouslySetInnerHTML={{ __html: "<p>Some dangerous HTML</p>" }} />
    </div>
  );
};

export default BadPracticeGallery;
