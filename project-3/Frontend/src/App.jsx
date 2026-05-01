import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreatePost from "./pages/CreatePost";
import ShowPosts from "./pages/ShowPosts";

const App = () => {


    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element= <CreatePost /> />
                <Route path="/show-post" element=<ShowPosts /> />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
