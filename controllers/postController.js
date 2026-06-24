import Post from "../models/Post.js";

export const createPage = (req, res) => {
    res.render("createPost");
}

export const createPost = async (req, res) => {
    try {
        const { title, content } = req.body;
        await Post.create({
            title,
            content,
            author: req.session.user._id
        });
        res.redirect("/posts");
    } catch (error) {
        console.log(error);
    }
}

export const getPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate("author");
        res.render("posts", {
            posts
        });
    } catch (error) {
        console.log(error);
        13
    }
}

export const getSinglePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate("author");
        res.render("singlePost", {
            post
        });
    } catch (error) {
        console.log(error);
    }
}

export const deletePost = async (req, res) => {
    try {
        await Post.findByIdAndDelete(req.params.id);
        res.redirect("/posts");
    } catch (error) {
        console.log(error);
    }
}

export const editPost = async (req, res) => {
    const post = await Post.findById(req.params.id);
    res.render("editPost", {
        post
    });
}

export const updatePost = async (req, res) => {
    try {
        const { title, content } = req.body;
        await Post.findByIdAndUpdate(req.params.id, {
            title,
            content
        });
        res.redirect("/posts");
    } catch (error) {
        console.log(error);
    }
}

export const logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect("/");
    });
}