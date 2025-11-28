package com.klef.sdp.service;

import java.util.List;

import com.klef.sdp.model.Admin;
import com.klef.sdp.model.Customer;


import com.klef.sdp.model.Manager;

import com.klef.sdp.model.Event;
import com.klef.sdp.model.Movie;
import com.klef.sdp.model.Owner;

public interface AdminService 
{
  public Admin checkadminlogin(String username, String password);
  
  public List<Customer> viewallcustomers();
  public String deletecustomer(int custId);
  
  public String addmanager(Manager manager);
  public List<Manager> viewallmanagers();
  public String deletemanager(int managerId);
  
  public List<Owner> viewallowners();
  public String verifyOwner(int ownerId, boolean status);
  public String deleteowner(int ownerId);
  
  public List<Event> viewallevents();
  public String approveEvent(int eventId, boolean status);
  
  public List<Movie> viewallmovies();
  public String deletemovie(int movieId);
  
  public long getCustomerCount();
  public long getManagerCount();
  public long getOwnerCount();
  public long getEventCount();
  public long getMovieCount();
  public long getTicketCount();
  public double getTotalRevenue();
}