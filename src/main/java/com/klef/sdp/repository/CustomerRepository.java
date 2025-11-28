package com.klef.sdp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.klef.sdp.model.Customer;


@Repository
public interface CustomerRepository extends JpaRepository<Customer, Integer>
{
  public Customer findByUsernameAndPassword(String username, String password);
  
  public Customer findByEmail(String email);
  
  public Customer findByUsername(String username);
  
  @Query("SELECT COUNT(c) FROM Customer c")
  public long getCustomerCount();
}