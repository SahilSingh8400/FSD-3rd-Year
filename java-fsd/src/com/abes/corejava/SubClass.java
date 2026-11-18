package com.abes.corejava;

public class SubClass extends SuperClass{
    String section="Cse 24";
    public SubClass(){
        super();
        System.out.println("subclass constructor");
    }
    public String display(){
        return super.name;
    }

}
