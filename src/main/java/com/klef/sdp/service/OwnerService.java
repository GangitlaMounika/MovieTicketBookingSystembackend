package com.klef.sdp.service;

import java.util.List;

import com.klef.sdp.model.Movie;
import com.klef.sdp.model.Owner;

import com.klef.sdp.model.Ticket;

public interface OwnerService 
{
    public String registerOwner(Owner owner);
    public Owner checklogin(String username, String password);
    public String updateProfile(Owner owner);
    
    public String addMovie(Movie movie);
    public List<Movie> getAllMovies();
    public String updateMovie(Movie movie);
    public String deleteMovie(int movieId);
    
    public List<Ticket> getTicketsByTheatreOwner(int ownerId);
}