package mth.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "rolesmapping")
public class Rolesmapping {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    Long role;
    Long mid;

    public Long getId()          { return id; }
    public void setId(Long id)   { this.id = id; }
    public Long getRole()        { return role; }
    public void setRole(Long r)  { this.role = r; }
    public Long getMid()         { return mid; }
    public void setMid(Long m)   { this.mid = m; }
}
