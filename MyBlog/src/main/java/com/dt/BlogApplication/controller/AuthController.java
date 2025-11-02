package com.dt.BlogApplication.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins="http://localhost:5173")
public class AuthController {

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody Map<String,String> credentials) {
		
		String username=credentials.get("username");
		String password=credentials.get("password");
		
		if("admin".equals(username) && "1234".equals(password)) {
			
			String token="demo-jwt-"+System.currentTimeMillis();
			Map<String,Object> response=new HashMap<>();
			Map<String,String> user=new HashMap<>();
			user.put("username", username);
			response.put("token", token);
			response.put("user", user);
			return ResponseEntity.ok(response);
		} else {
			
			return ResponseEntity.status(401).body(Map.of("error","Invalid Credentials"));
		}
	}
}
