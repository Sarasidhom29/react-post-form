import { useState } from "react";

export default function AppForm({ posts, setPosts }) {
  const [postObj, setPostObj] = useState({
    id: undefined,
    author: "",
    title: "",
    body: "",
    public: true,
  });

  const handleFormData = (e) => {
    const { name, value, checked } = e.target;
    setPostObj({
      ...postObj,
      [name]: e.target.type === "checkbox" ? checked : value,
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const requiredKeys = ["author", "title", "body"];
    const missing = requiredKeys.filter((key) => !postObj[key]?.trim());
    if (missing.length > 0) {
      alert("Compila tutti i campi obbligatori: autore, titolo, corpo del post.");
      return;
    }

    const payload = {
      ...postObj,
      id: posts.length + 1, // id simulato
    };

    try {
      const response = await fetch(
        "https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`Errore ${response.status}`);
      }

      const data = await response.json();
      console.log("DATI RICEVUTI DAL SERVER (POST):", data);

      // Aggiorno solo lo stato locale per mostrare il nuovo post пока
      setPosts([...posts, { ...postObj, id: posts.length + 1 }]);
    } catch (error) {
      console.error("ERRORE NEL POST AL SERVER:", error);
    }
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <div className="container my-5">
        <div className="mb-3">
          <label className="form-label">Author:</label>
          <input
            className="form-control"
            type="text"
            placeholder="Input the author"
            value={postObj.author}
            name="author"
            onChange={handleFormData}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Title:</label>
          <input
            className="form-control"
            type="text"
            placeholder="Input the title"
            value={postObj.title}
            name="title"
            onChange={handleFormData}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleFormControlTextarea1" className="form-label">
            Body of the post:
          </label>
          <textarea
            className="form-control"
            id="exampleFormControlTextarea1"
            rows="3"
            placeholder="Input the body"
            value={postObj.body}
            name="body"
            onChange={handleFormData}
          />
        </div>
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            id="exampleCheck1"
            checked={postObj.public}
            name="public"
            onChange={handleFormData}
          />
          <label className="form-check-label" htmlFor="exampleCheck1">
            Public
          </label>
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </div>
    </form>
  );
}