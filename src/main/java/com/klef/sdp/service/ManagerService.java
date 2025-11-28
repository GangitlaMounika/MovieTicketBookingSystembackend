package com.klef.sdp.service;

import java.util.List;
import java.util.Map;

import com.klef.sdp.model.Event;

import com.klef.sdp.model.Manager;
import com.klef.sdp.model.Review;
import com.klef.sdp.model.Ticket;

public interface ManagerService 
{
  public String registerManager(Manager manager);
  public Manager checklogin(String username, String password);
  public String updateProfile(Manager manager);
  
  public String addEvent(Event event);
  public List<Event> getEventsByManager(int managerId);
  public String updateEvent(Event event);
  public String deleteEvent(int eventId);
  
  public List<Ticket> getTicketsByManager(int managerId);
  public List<Review> getReviewsByManager(int managerId);
  
  public Map<String, Object> getEventStatistics(int eventId);
}