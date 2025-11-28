package com.klef.sdp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.klef.sdp.model.Owner;


@Repository
public interface OwnerRepository extends JpaRepository<Owner, Integer>
{
  public Owner findByUsernameAndPassword(String username, String password);
  
  public Owner findByEmail(String email);
  
  public Owner findByUsername(String username);
  
  public List<Owner> findByVerified(boolean verified);
  
  @Modifying
  @Transactional
  @Query("UPDATE Owner t SET t.verified = ?1 WHERE t.id = ?2")
  public int updateVerificationStatus(boolean status, int id);
  
  @Query("SELECT COUNT(t) FROM Owner t")
  public long getOwnerCount();
}