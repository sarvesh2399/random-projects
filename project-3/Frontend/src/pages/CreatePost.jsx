import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData(e.target);
        console.log(data);
        try {
            axios.post("http://localhost:3000/create-post", data);

            console.log("Post created successfully");
            navigate("/show-post");
        } catch (error) {
            console.error("Error uploading post:", error);
        }
    };

    return (
        <div>
            <div className="container">
                <div className="form-card">
                    <h2 className="title">Upload Image</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Image</label>
                            <input
                                name="image"
                                type="file"
                                accept="image/*"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Caption</label>
                            <input
                                type="text"
                                placeholder="Enter caption..."
                                name="caption"
                                required
                            />
                        </div>

                        <button type="submit" className="submit-btn">
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreatePost;
