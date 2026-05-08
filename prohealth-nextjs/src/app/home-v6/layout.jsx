"use client"
import React from 'react'
import Header from '../ui/Header'
import FooterStyle3 from '../ui/Footer/FooterStyle3'

export default function Layout({ children }) {
  return (
    <>
      <Header logoSrc="/images/logo_white.svg" variant="cs_white_color cs_color_1" />
      <main>{children}</main>
      <FooterStyle3 />
    </>
  )
}
