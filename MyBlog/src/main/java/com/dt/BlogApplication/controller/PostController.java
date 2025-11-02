package com.dt.BlogApplication.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dt.BlogApplication.model.Post;
import com.dt.BlogApplication.repository.PostRepository;

@RestController
@RequestMapping("/posts")
@CrossOrigin(origins = "http://localhost:5173")
public class PostController {

	final private PostRepository repo;

	public PostController(PostRepository repo) {
		super();
		this.repo = repo;
	}

	@GetMapping("/test")
	public String test() {
		return "Welcome to the blog";
	}

	@GetMapping
	public List<Post> getAll() {

		return repo.findAll();
	}

	@GetMapping("/{id}")
	public Post getById(@PathVariable Long id) {

		return repo.findById(id).orElseThrow();
	}

	@PostMapping
	public Post create(@RequestBody Post post) {

		return repo.save(post);
	}

	@PutMapping("/{id}")
	public Post update(@PathVariable Long id, @RequestBody Post post) {

		post.setId(id);
		return repo.save(post);
	}

	@DeleteMapping("/{id}")
	public void delete(@PathVariable Long id) {
		repo.deleteById(id);
	}
}
