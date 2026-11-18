package com.abes.corejava;

public class SubClassChild extends SubClass{
    String branch="CSE";
    String collge= "ABES EC";

    public SubClassChild(){
        System.out.println("subclass child constuctor");
    }
    public String display(){
        return super.display();
    }
}
