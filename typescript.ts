import { useState } from "react";

// Variabler
let variableName: number = 0;

// number, string, array, object, boolean

// Kombinera datatyper
let superheroName: string | null = "Ironman";
superheroName = null;

let nullOrStringOrNumber: string | number | null = 4;

// Funktioner
function add(a: number, b: number): number {
  return a + b;
}

function printHello() {
  console.log("Hello World!");
}

// Klasser
class User {
  private name: string;
  email: string;
  password: string;
  public createdAt: Date;

  constructor(name: string, email: string, password: string, createdAt: Date) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.createdAt = createdAt;
  }

  public checkPassword(password: string): boolean {
    return this.password.localeCompare(password) == 0;
  }
}

// Interface
interface Post {
  id: number;
  title: string;
  body: string;
}

let post: Post = {
  id: 1,
  title: "Post title",
  body: "Post body",
};

enum Page {
  Home,
  About,
  Settings,
}
