package com.abes.corejava;

public class Main {
    static void main() {
//        System.out.println("hello");
//        SubClass obj=new SubClass();
//        System.out.println("name: "+obj.name);
//        System.out.println("section: "+obj.section);
//
        SubClassChild child= new SubClassChild();
        String name=child.name;
        String branch=child.branch;
        String section= child.section;
        String college=child.collge;

        System.out.println("name: "+name);
        System.out.println("branch: "+branch);
        System.out.println("section: "+section);
        System.out.println("colloge: "+ college);
    }
}
