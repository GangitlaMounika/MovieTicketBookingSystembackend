package com.klef.sdp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.klef.sdp.model.Event;
import com.klef.sdp.model.Manager;
import com.klef.sdp.model.Review;
import com.klef.sdp.model.Ticket;
import com.klef.sdp.service.ManagerService;
@RestController
@RequestMapping("/eventmanager")
@CrossOrigin("*")
public class ManagerController 
{
    @Autowired
    private ManagerService ManagerService;
    
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Manager manager)
    {
        try
        {
            String output = ManagerService.registerManager(manager);
            return ResponseEntity.ok(output);
        }
        catch(Exception e)
        {
            return ResponseEntity.status(500).body("Registration Failed ...");
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Manager manager) 
    {
        try 
        {
            Manager m = ManagerService.checklogin(manager.getUsername(), manager.getPassword());

            if (m != null) 
            {
                return ResponseEntity.ok(m);
            } 
            else 
            {
                return ResponseEntity.status(401).body("Invalid Username or Password");
            }
        } 
        catch (Exception e) 
        {
            return ResponseEntity.status(500).body("Login failed: " + e.getMessage());
        }
    }
    
    @PutMapping("/updateprofile")
    public ResponseEntity<String> updateprofile(@RequestBody Manager manager)
    {
        try
        {
            String output = ManagerService.updateProfile(manager);
            return ResponseEntity.ok(output);
        }
        catch(Exception e)
        {
            return ResponseEntity.status(500).body("Failed to Update Profile ... !!");
        }
    }
    
    @PostMapping("/addevent")
    public ResponseEntity<String> addevent(@RequestBody Event event)
    {
        try
        {
            event.setApproved(false);
            event.setAvailableSeats(event.getCapacity());
            String output = ManagerService.addEvent(event);
            return ResponseEntity.ok(output);
        }
        catch(Exception e)
        {
            return ResponseEntity.status(500).body("Failed to Add Event ... !!" + e.getMessage());
        }
    }
    
    @GetMapping("/viewmyevents/{managerId}")
    public ResponseEntity<List<Event>> viewmyevents(@PathVariable int managerId)
    {
        List<Event> events = ManagerService.getEventsByManager(managerId);
        return ResponseEntity.ok(events);
    }
    
    @PutMapping("/updateevent")
    public ResponseEntity<String> updateevent(@RequestBody Event event)
    {
        try
        {
            String output = ManagerService.updateEvent(event);
            return ResponseEntity.ok(output);
        }
        catch(Exception e)
        {
            return ResponseEntity.status(500).body("Failed to Update Event ... !!");
        }
    }
    
    @DeleteMapping("/deleteevent")
    public ResponseEntity<String> deleteevent(@RequestParam int eventId)
    {
        try
        {
            String output = ManagerService.deleteEvent(eventId);
            return ResponseEntity.ok(output);
        }
        catch(Exception e)
        {
            return ResponseEntity.status(500).body("Failed to Delete Event ... !!");
        }
    }
    
    @GetMapping("/viewalltickets/{managerId}")
    public ResponseEntity<List<Ticket>> viewalltickets(@PathVariable int managerId)
    {
        List<Ticket> tickets =ManagerService.getTicketsByManager(managerId);
        return ResponseEntity.ok(tickets);
    }
    
    @GetMapping("/viewreviews/{managerId}")
    public ResponseEntity<List<Review>> viewreviews(@PathVariable int managerId)
    {
        List<Review> reviews = ManagerService.getReviewsByManager(managerId);
        return ResponseEntity.ok(reviews);
    }
    
    @GetMapping("/eventstatistics/{eventId}")
    public ResponseEntity<?> getEventStatistics(@PathVariable int eventId)
    {
        try
        {
            return ResponseEntity.ok(ManagerService.getEventStatistics(eventId));
        }
        catch(Exception e)
        {
            return ResponseEntity.status(500).body("Failed to Get Event Statistics ... !!");
        }
    }
}