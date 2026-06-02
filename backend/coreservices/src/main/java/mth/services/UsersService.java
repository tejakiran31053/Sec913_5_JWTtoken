package mth.services;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import mth.models.Menus;
import mth.models.Roles;
import mth.models.Rolesmapping;
import mth.models.Tasks;
import mth.models.Users;
import mth.repository.MenusRepository;
import mth.repository.RolesmappingRepository;
import mth.repository.RolesRepository;
import mth.repository.TasksRepository;
import mth.repository.UsersRepository;

@Service
public class UsersService {

    @Autowired UsersRepository       UR;
    @Autowired RolesRepository       RR;
    @Autowired MenusRepository       MR;
    @Autowired RolesmappingRepository RMR;
    @Autowired TasksRepository       TR;
    @Autowired JwtService            JWT;

    // ── Auth ─────────────────────────────────────────────────────────────────
    public Object signup(Users U) {
        Map<String, Object> response = new HashMap<>();
        try {
            Object id = UR.checkByEmail(U.getEmail());
            if (id != null) {
                response.put("code",    501);
                response.put("message", "Email ID already registered");
            } else {
                U.setRole(1);
                U.setStatus(1);
                UR.save(U);
                response.put("code",    200);
                response.put("message", "User account has been created.");
            }
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    public Object signin(Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            Object role = UR.validateCredentials(
                data.get("username").toString(),
                data.get("password").toString()
            );
            if (role != null) {
                response.put("code", 200);
                response.put("jwt",  JWT.generateJWT(data.get("username"), role));
            } else {
                response.put("code",    404);
                response.put("message", "Invalid Credentials!");
            }
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    public Object uinfo(String token) {
        Map<String, Object> response = new HashMap<>();
        try {
            Map<String, Object> payload = JWT.validateJWT(token);
            String email = (String) payload.get("username");
            Users U = (Users) UR.findByEmail(email);
            List<Object> menuList = UR.getMenus(Long.valueOf(U.getRole()));

            response.put("code",     200);
            response.put("fullname", U.getFullname());
            response.put("email",    U.getEmail());
            response.put("phone",    U.getPhone());
            response.put("role",     U.getRole());
            response.put("menulist", menuList);
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    // ── Users ─────────────────────────────────────────────────────────────────
    public Object listUsers() {
        Map<String, Object> response = new HashMap<>();
        try {
            response.put("code",  200);
            response.put("users", UR.findAll());
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    // ── Roles ─────────────────────────────────────────────────────────────────
    public Object getRoles() {
        Map<String, Object> response = new HashMap<>();
        try {
            response.put("code",  200);
            response.put("roles", RR.findAll());
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    public Object addRole(Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            String rolename = data.get("rolename").toString();
            long nextId = RR.findAll().stream().mapToLong(Roles::getRole).max().orElse(0) + 1;
            Roles r = new Roles();
            r.setRole(nextId);
            r.setRolename(rolename);
            RR.save(r);
            response.put("code",    200);
            response.put("message", "Role '" + rolename + "' added successfully");
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    // ── Menus ─────────────────────────────────────────────────────────────────
    public Object getMenus() {
        Map<String, Object> response = new HashMap<>();
        try {
            response.put("code",  200);
            response.put("menus", MR.findAll());
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    public Object addMenu(Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            String menuname = data.get("menuname").toString();
            long nextId = MR.findAll().stream().mapToLong(Menus::getMid).max().orElse(0) + 1;
            Menus m = new Menus();
            m.setMid(nextId);
            m.setMenu(menuname);
            m.setIcon("dashboard.png");
            MR.save(m);
            response.put("code",    200);
            response.put("message", "Menu '" + menuname + "' added successfully");
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    // ── Role-Menu Mapping ─────────────────────────────────────────────────────
    @SuppressWarnings("unchecked")
    public Object addMapping(Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            Long role = Long.valueOf(data.get("role").toString());
            List<Integer> mids = (List<Integer>) data.get("mids");
            RMR.deleteByRole(role);
            for (Integer mid : mids) {
                Rolesmapping rm = new Rolesmapping();
                rm.setRole(role);
                rm.setMid(Long.valueOf(mid));
                RMR.save(rm);
            }
            response.put("code",    200);
            response.put("message", "Mapping updated successfully");
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    // ── Tasks ─────────────────────────────────────────────────────────────────
    public Object getAllTasks() {
        try {
            return TR.findAll();
        } catch (Exception e) {
            Map<String, Object> err = new HashMap<>();
            err.put("code",    500);
            err.put("message", e.getMessage());
            return err;
        }
    }

    public Object addTask(Map<String, Object> data) {
        Map<String, Object> response = new HashMap<>();
        try {
            Tasks t = new Tasks();
            t.setTask(data.get("task").toString());
            t.setDesc(data.containsKey("desc") ? data.get("desc").toString() : "");
            TR.save(t);
            response.put("code",    200);
            response.put("message", "Task added successfully");
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }

    public Object deleteTask(Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            TR.deleteById(id);
            response.put("code",    200);
            response.put("message", "Task deleted");
        } catch (Exception e) {
            response.put("code",    500);
            response.put("message", e.getMessage());
        }
        return response;
    }
}
