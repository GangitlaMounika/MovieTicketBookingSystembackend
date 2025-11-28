package com.klef.sdp.service;

import java.util.*;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klef.sdp.model.Customer;
import com.klef.sdp.model.Event;
import com.klef.sdp.model.Movie;
import com.klef.sdp.model.Review;
import com.klef.sdp.model.Ticket;
import com.klef.sdp.repository.CustomerRepository;
import com.klef.sdp.repository.EventRepository;
import com.klef.sdp.repository.MovieRepository;
import com.klef.sdp.repository.ReviewRepository;
import com.klef.sdp.repository.TicketRepository;

import jakarta.transaction.Transactional;

@Service
public class CustomerServiceImpl implements CustomerService
{
    @Autowired
    private CustomerRepository custRepo;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private TicketRepository ticketRepository;

    @Autowired
    private ReviewRepository reviewRepository;

    @Override
    public String registerCustomer(Customer cust)
    {
        
        if (cust.getBalance() == 0.0) {
            cust.setBalance(500.0);
        }
        custRepo.save(cust);
        return "Customer Registered Successfully";
    }

    @Override
    public Customer checkcustomerlogin(String username, String password)
    {
        return custRepo.findByUsernameAndPassword(username, password);
    }

    @Override
    public String updateCustomerProfile(Customer cust)
    {
        Optional<Customer> optionalCust = custRepo.findById(cust.getId());

        if(optionalCust.isPresent())
        {
            Customer existingCust = optionalCust.get();

            existingCust.setName(cust.getName());
            existingCust.setEmail(cust.getEmail());
            existingCust.setMobileno(cust.getMobileno());
            existingCust.setPassword(cust.getPassword());
            existingCust.setLocation(cust.getLocation());

            custRepo.save(existingCust);

            return "Customer Profile Updated Successfully";
        }
        else
        {
            return "Customer ID Not Found to Update";
        }
    }

    @Override
    public List<Event> viewAllEvents()
    {
        return eventRepository.findByApproved(true);
    }

    @Override
    public Event viewEventById(int eventId)
    {
        return eventRepository.findById(eventId).orElse(null);
    }

    @Override
    public List<Movie> viewAllMovies()
    {
        return movieRepository.findByActive(true);
    }

    @Override
    public Movie viewMovieById(int movieId)
    {
        return movieRepository.findById(movieId).orElse(null);
    }

    @Override
    public List<Event> searchEvents(String keyword)
    {
        return eventRepository.searchEventsByTitle(keyword);
    }

    @Override
    public List<Movie> searchMovies(String keyword)
    {
        return movieRepository.searchMoviesByTitle(keyword);
    }

    
    @Override
    @Transactional
    public String bookTicket(Ticket ticket)
    {
        
        Customer cust = custRepo.findById(ticket.getCust().getId()).orElse(null);
        Event event = eventRepository.findById(ticket.getEvent().getId()).orElse(null);
        if (cust == null || event == null) {
            return "Invalid User or Event";
        }

        // Parse requested seats
        List<String> requestedSeats = Arrays.stream(ticket.getSeatDetails().split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toList());

       
        
        List<Ticket> bookedTickets = ticketRepository.findByEvent(event);
        Set<String> alreadyBookedSeats = bookedTickets.stream()
            .flatMap(t -> Arrays.stream(t.getSeatDetails().split(",")))
            .map(String::trim)
            .filter(s -> !s.isEmpty())
            .collect(Collectors.toSet());

        for (String seat : requestedSeats) {
            if (alreadyBookedSeats.contains(seat)) {
                return "Seat " + seat + " is already booked!";
            }
        }

        if (requestedSeats.size() != ticket.getNumberOfSeats()) {
            return "Selected seat count mismatch with numberOfSeats.";
        }

        if (requestedSeats.size() > event.getAvailableSeats()) {
            return "Not enough seats available.";
        }

        
        double totalCost = requestedSeats.size() * event.getCost();

        
        if (cust.getBalance() < totalCost) {
            return "Insufficient Wallet Balance!";
        }
        cust.setBalance(cust.getBalance() - totalCost);
        custRepo.save(cust);

        
        event.setAvailableSeats(event.getAvailableSeats() - requestedSeats.size());
        eventRepository.save(event);

       
        ticket.setPaymentDone(true);
        ticket.setTotalAmount(totalCost);

       
        ticketRepository.save(ticket);

        return "Ticket Booked Successfully";
    }

    @Override
    public List<Ticket> getUserTickets(int custId)
    {
        Customer cust = custRepo.findById(custId).orElse(null);
        return ticketRepository.findByCust(cust);
    }

    @Override
    public String addReview(Review review)
    {
        reviewRepository.save(review);
        return "Review Added Successfully";
    }

    @Override
    public List<Review> getEventReviews(int eventId)
    {
        Event event = eventRepository.findById(eventId).orElse(null);
        return reviewRepository.findByEvent(event);
    }

    @Override
    public double getUserWalletBalance(int userId) {
        Customer cust =  custRepo.findById(userId).orElse(null);
        return cust!= null ? cust.getBalance() : 0.0;
    }

    @Override
    @Transactional
    public String addToUserWallet(int userId, double amount) {
        Customer cust= custRepo.findById(userId).orElse(null);
        if (cust == null) return "Customer not found";
        if (amount <= 0) return "Amount must be positive";
        cust.setBalance(cust.getBalance() + amount);
        custRepo.save(cust);
        return "Amount added successfully. New balance: " + cust.getBalance();
    }
}