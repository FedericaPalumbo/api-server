package com.example.demo;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import com.google.gson.Gson;
import java.sql.*;

@RestController
public class ArticoliController {
//chiamata: http://localhost:8080/articoli/listaarticoli
   //@GetMapping("/articoli/listaarticoli") //istruzione sintetica per il get  
   //oppure: (opzione più usata)
   @RequestMapping(value="/articoli/listaarticoli", method = RequestMethod.GET)
   public String articoli(){
    //codice che fa return del json con lista articoli
     String json = "";

        try {

            // ===== CONNESSIONE =====
            Connection myConnection = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/negozio",
                    "root",
                    "password"
            );

            // ===== SELECT =====
            Statement myStatement = myConnection.createStatement();
            ResultSet myResultSet = myStatement.executeQuery("SELECT * FROM tblArticoli");

            // ===== ARRAYLIST =====
            ArrayList<Articolo> myArrayListArticoli = new ArrayList<>();

            while (myResultSet.next()) {

                Articolo myArticolo = new Articolo(
                        myResultSet.getInt(1),
                        myResultSet.getString(2),
                        myResultSet.getString(3),
                        myResultSet.getFloat(4),
                        myResultSet.getInt(5),
                        myResultSet.getFloat(6)
                );

                myArrayListArticoli.add(myArticolo);
            }

            // ===== JSON =====
            Gson gson = new GsonBuilder().setPrettyPrinting().create();
            json = gson.toJson(myArrayListArticoli);

            myConnection.close();

        } catch (Exception e) {
            return "Errore: " + e.getMessage();
        }

        return json;
    }



}// chiusura controller
