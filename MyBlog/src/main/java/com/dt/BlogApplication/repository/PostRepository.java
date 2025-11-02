package com.dt.BlogApplication.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.dt.BlogApplication.model.Post;

public interface PostRepository extends JpaRepository<Post,Long>{

}
