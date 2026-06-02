package mth.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tasks")
public class Tasks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    String task;
    String desc;

    public Long getId()             { return id; }
    public void setId(Long id)      { this.id = id; }
    public String getTask()         { return task; }
    public void setTask(String t)   { this.task = t; }
    public String getDesc()         { return desc; }
    public void setDesc(String d)   { this.desc = d; }
}
