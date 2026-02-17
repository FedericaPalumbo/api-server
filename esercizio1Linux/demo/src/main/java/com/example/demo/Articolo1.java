package com.example.demo;


public class Articolo1 {

    private int ArticoloID;
    private String nome;
    private String descrizione;
    private float prezzoVenditaUnitario;
    private int giacenza;
    private float aliquotaIva;

    public int getArticoloID() {
        return ArticoloID;
    }

    public void setArticoloID(int articoloID) {
        ArticoloID = articoloID;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getDescrizione() {
        return descrizione;
    }

    public void setDescrizione(String descrizione) {
        this.descrizione = descrizione;
    }

    public float getPrezzoVenditaUnitario() {
        return prezzoVenditaUnitario;
    }

    public void setPrezzoVenditaUnitario(float prezzoVenditaUnitario) {
        this.prezzoVenditaUnitario = prezzoVenditaUnitario;
    }

    public int getGiacenza() {
        return giacenza;
    }

    public void setGiacenza(int giacenza) {
        this.giacenza = giacenza;
    }

    public float getAliquotaIva() {
        return aliquotaIva;
    }

    public void setAliquotaIva(float aliquotaIva) {
        this.aliquotaIva = aliquotaIva;
    }

    public Articolo1(int articoloID, String nome, String descrizione, float prezzoVenditaUnitario, int giacenza, float aliquotaIva) {
        ArticoloID = articoloID;
        this.nome = nome;
        this.descrizione = descrizione;
        this.prezzoVenditaUnitario = prezzoVenditaUnitario;
        this.giacenza = giacenza;
        this.aliquotaIva = aliquotaIva;
    }

    public Articolo1() {
    }
}