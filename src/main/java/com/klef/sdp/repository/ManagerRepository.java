package com.klef.sdp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;


import com.klef.sdp.model.Manager;

@Repository
public interface ManagerRepository extends JpaRepository<Manager, Integer>
{
  public Manager findByUsernameAndPassword(String username, String password);
  
  public Manager findByEmail(String email);
  
  public Manager findByUsername(String username);
  
  @Query("SELECT COUNT(m) FROM Manager m")
  public long getManagerCount();
}