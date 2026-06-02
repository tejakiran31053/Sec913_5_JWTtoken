package mth.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import mth.models.Users;
import mth.services.JwtService;
import mth.services.UsersService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/authservice")
public class UsersController {

    @Autowired UsersService US;
    @Autowired JwtService   JWT;

    // ── Auth ──────────────────────────────────────────────────────────────────
    @PostMapping("/signup")
    public Object signup(@RequestBody Users U) { return US.signup(U); }

    @PostMapping("/signin")
    public Object signin(@RequestBody Map<String, Object> data) { return US.signin(data); }

    @GetMapping("/uinfo")
    public Object uinfo(@RequestHeader("Token") String token) { return US.uinfo(token); }

    @GetMapping("/test")
    public String test() { return "Welcome I'm fine"; }

    // ── Users ─────────────────────────────────────────────────────────────────
    @GetMapping("/listusers")
    public Object listusers() { return US.listUsers(); }

    // ── Roles ─────────────────────────────────────────────────────────────────
    @GetMapping("/roles")
    public Object getRoles() { return US.getRoles(); }

    @PostMapping("/addrole")
    public Object addRole(@RequestBody Map<String, Object> data) { return US.addRole(data); }

    // ── Menus ─────────────────────────────────────────────────────────────────
    @GetMapping("/menus")
    public Object getMenus() { return US.getMenus(); }

    @PostMapping("/addmenu")
    public Object addMenu(@RequestBody Map<String, Object> data) { return US.addMenu(data); }

    // ── Role-Menu Mapping ─────────────────────────────────────────────────────
    @PostMapping("/addmapping")
    public Object addMapping(@RequestBody Map<String, Object> data) { return US.addMapping(data); }

    // ── Tasks ─────────────────────────────────────────────────────────────────
    @GetMapping("/tasks")
    public Object getTasks() { return US.getAllTasks(); }

    @PostMapping("/tasks")
    public Object addTask(@RequestBody Map<String, Object> data) { return US.addTask(data); }

    @DeleteMapping("/tasks/{id}")
    public Object deleteTask(@PathVariable Long id) { return US.deleteTask(id); }

    // ── JWT Demo ──────────────────────────────────────────────────────────────
    @PostMapping("/generatetoken")
    public Object generateToken(@RequestBody Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            String token = JWT.generateCustomJWT(
                data.get("name").toString(),
                data.get("section").toString(),
                data.get("date").toString()
            );
            response.put("code",    200);
            response.put("token",   token);
            response.put("message", "JWT token generated successfully");
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", "Error: " + e.getMessage());
        }
        return response;
    }

    @PostMapping("/validatetoken")
    public Object validateToken(@RequestBody Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            Map<String, Object> payload = JWT.validateCustomJWT(data.get("token").toString());
            response.put("code",    200);
            response.put("message", "Valid");
            response.put("name",    payload.get("name"));
            response.put("section", payload.get("section"));
            response.put("date",    payload.get("date"));
        } catch (Exception e) {
            response.put("code",    401);
            response.put("message", "Invalid Token: " + e.getMessage());
        }
        return response;
    }
}
