package com.klef.sdp.service;

import java.util.List;


import com.klef.sdp.model.Customer;
import com.klef.sdp.model.Event;
import com.klef.sdp.model.Movie;
import com.klef.sdp.model.Review;
import com.klef.sdp.model.Ticket;

public interface CustomerService 
{
  public String registerCustomer(Customer cust);
  public Customer checkcustomerlogin(String username, String password);
  public String updateCustomerProfile(Customer cust);
  
  public List<Event> viewAllEvents();
  public Event viewEventById(int eventId);
  
  public List<Movie> viewAllMovies();
  public Movie viewMovieById(int movieId);
  
  public List<Event> searchEvents(String keyword);
  public List<Movie> searchMovies(String keyword);
  
  public String bookTicket(Ticket ticket);
  public List<Ticket> getUserTickets(int userId);
  
  public String addReview(Review review);
  public List<Review> getEventReviews(int eventId);

 
  public double getUserWalletBalance(int userId);
  public String addToUserWallet(int userId, double amount);
}