"use client"
import React from 'react'
import Header from '../ui/Header'
import FooterStyle4 from '../ui/Footer/FooterStyle4'

export default function Layout({ children }) {
  return (
    <>
      <Header
        logoSrc="/images/logo.svg"
        variant="cs_heading_color cs_color_2"
        actionBtnText="Book Now"
        actionBtnUrl="/appointments"
      />
      <main>{children}</main>
      <FooterStyle4 />
    </>
  )
}
