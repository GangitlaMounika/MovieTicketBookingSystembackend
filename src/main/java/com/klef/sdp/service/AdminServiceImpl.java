package com.klef.sdp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klef.sdp.model.Admin;
import com.klef.sdp.model.Customer;

import com.klef.sdp.model.Manager;

import com.klef.sdp.model.Event;
import com.klef.sdp.model.Movie;
import com.klef.sdp.model.Owner;
import com.klef.sdp.repository.AdminRepository;
import com.klef.sdp.repository.CustomerRepository;



import com.klef.sdp.repository.EventRepository;
import com.klef.sdp.repository.ManagerRepository;
import com.klef.sdp.repository.MovieRepository;
import com.klef.sdp.repository.OwnerRepository;
import com.klef.sdp.repository.TicketRepository;
import com.klef.sdp.repository.PaymentRepository;

@Service
public class AdminServiceImpl implements AdminService
{
    @Autowired
    private AdminRepository adminRepository;
    
    @Autowired
    private CustomerRepository custRepo;
    
    @Autowired
    private ManagerRepository managerRepo;
    
    @Autowired
    private OwnerRepository ownerRepo;
    
    @Autowired
    private EventRepository eventRepository;
    
    @Autowired
    private MovieRepository movieRepository;
    
    @Autowired
    private TicketRepository ticketRepository;
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Override
    public Admin checkadminlogin(String username, String password) 
    {
        return adminRepository.findByUsernameAndPassword(username, password);
    }

    @Override
    public List<Customer> viewallcustomers() 
    {
        return custRepo.findAll();
    }
    
    @Override
    public String deletecustomer(int custId) 
    {
        Optional<Customer> cust= custRepo.findById(custId);
        
        if (cust.isPresent()) 
        {    
            custRepo.deleteById(custId);
            return "Customer Deleted Successfully";
        } 
        else 
        {
            return "Customer ID Not Found";
        }
    }

    @Override
    public String addmanager(Manager manager) 
    {
        managerRepo.save(manager);
        return "Event Manager Added Successfully";
    }

    @Override
    public List<Manager> viewallmanagers() 
    {
        return managerRepo.findAll();
    }
    
    @Override
    public String deletemanager(int managerId) 
    {
        Optional<Manager> manager = managerRepo.findById(managerId);
        
        if (manager.isPresent()) 
        {    
            managerRepo.deleteById(managerId);
            return "Event Manager Deleted Successfully";
        } 
        else 
        {
            return "Event Manager ID Not Found";
        }
    }
    
    @Override
    public List<Owner> viewallowners() 
    {
        return ownerRepo.findAll();
    }
    
    @Override
    public String verifyOwner(int ownerId, boolean status) 
    {
        int rowsUpdated = ownerRepo.updateVerificationStatus(status, ownerId);
        
        if (rowsUpdated > 0) 
        {
            return "Theatre Owner Verification Status Updated Successfully";
        } 
        else 
        {
            return "Theatre Owner ID Not Found";
        }
    }
    
    @Override
    public String deleteowner(int ownerId) 
    {
        Optional<Owner> owner = ownerRepo.findById(ownerId);
        
        if (owner.isPresent()) 
        {    
            ownerRepo.deleteById(ownerId);
            return "Theatre Owner Deleted Successfully";
        } 
        else 
        {
            return "Theatre Owner ID Not Found";
        }
    }
    
    @Override
    public List<Event> viewallevents() 
    {
        return eventRepository.findAll();
    }
    
    @Override
    public String approveEvent(int eventId, boolean status) 
    {
        int rowsUpdated = eventRepository.updateApprovalStatus(status, eventId);
        
        if (rowsUpdated > 0) 
        {
            return "Event Approval Status Updated Successfully";
        } 
        else 
        {
            return "Event ID Not Found";
        }
    }
    
    @Override
    public List<Movie> viewallmovies() 
    {
        return movieRepository.findAll();
    }
    
    @Override
    public String deletemovie(int movieId) 
    {
        Optional<Movie> movie = movieRepository.findById(movieId);
        
        if (movie.isPresent()) 
        {    
            movieRepository.deleteById(movieId);
            return "Movie Deleted Successfully";
        } 
        else 
        {
            return "Movie ID Not Found";
        }
    }
    
    @Override
    public long getCustomerCount() 
    {
        return custRepo.count();
    }

    @Override
    public long getManagerCount() 
    {
        return managerRepo.count();
    }
    
    @Override
    public long getOwnerCount() 
    {
        return ownerRepo.count();
    }

    @Override
    public long getEventCount() 
    {
        return eventRepository.count();
    }
    
    @Override
    public long getMovieCount() 
    {
        return movieRepository.count();
    }
    
    @Override
    public long getTicketCount() 
    {
        return ticketRepository.count();
    }
    
    @Override
    public double getTotalRevenue() 
    {
        return paymentRepository.getTotalRevenue();
    }
}