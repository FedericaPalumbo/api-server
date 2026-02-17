package com.example.demo;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.sql.*;

@RestController
public class ArticoliController {

    @RequestMapping(value="/articoli/listaarticoli", method = RequestMethod.GET)
    public ArrayList<Articolo1> articoli(){

        ArrayList<Articolo1> lista = new ArrayList<>();

        try {

            Connection conn = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/negozio",
                    "root",
                    "password"
            );

            Statement st = conn.createStatement();
            ResultSet rs = st.executeQuery("SELECT * FROM tblArticoli");

            while(rs.next()){
                Articolo1 a = new Articolo1(
                        rs.getInt(1),
                        rs.getString(2),
                        rs.getString(3),
                        rs.getFloat(4),
                        rs.getInt(5),
                        rs.getFloat(6)
                );

                lista.add(a);
            }

            conn.close();

        } catch (Exception e){
            System.out.println(e.getMessage());
        }

        return lista;
    }
}
