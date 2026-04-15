'use client'

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Standard {
  id: number;
  week: number;
  male: number | null;
  female: number | null;
  depletion: number | null;
  livability: number | null;
  hand_wk_he: number | null;
  he_w_b: number | null;
  hhhe_cumm: number | null;
  avg_fem: number | null;
  m_house_ps: number | null;
  select_he: number | null;
  hhhe_ps1: number | null;
  hhhe_ps2: number | null;
  cumm_depl: number | null;
  lirm1: number | null;
  lirm2: number | null;
  lirm3: number | null;
}

export default function StandardsPage() {
  const [standards, setStandards] = useState<Standard[]>([])

  useEffect(() => {
    async function fetchStandards() {
      try {
        const response = await fetch('http://localhost:3001/standards')
        if (response.ok) {
          const data = await response.json()
          setStandards(data)
        }
      } catch (error) {
        console.error('Error fetching standards:', error)
      }
    }

    fetchStandards()
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Standards</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4">Note: The backend server must be running for the data to be displayed.</p>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Week</TableHead>
              <TableHead>Male</TableHead>
              <TableHead>Female</TableHead>
              <TableHead>Depletion</TableHead>
              <TableHead>Livability</TableHead>
              <TableHead>Hand Wk HE</TableHead>
              <TableHead>HE W B</TableHead>
              <TableHead>HHHE Cumm</TableHead>
              <TableHead>Avg Fem</TableHead>
              <TableHead>M House PS</TableHead>
              <TableHead>Select HE</TableHead>
              <TableHead>HHHE PS1</TableHead>
              <TableHead>HHHE PS2</TableHead>
              <TableHead>Cumm Depl</TableHead>
              <TableHead>LIRM1</TableHead>
              <TableHead>LIRM2</TableHead>
              <TableHead>LIRM3</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {standards.map((standard) => (
              <TableRow key={standard.id}>
                <TableCell>{standard.week}</TableCell>
                <TableCell>{standard.male}</TableCell>
                <TableCell>{standard.female}</TableCell>
                <TableCell>{standard.depletion}</TableCell>
                <TableCell>{standard.livability}</TableCell>
                <TableCell>{standard.hand_wk_he}</TableCell>
                <TableCell>{standard.he_w_b}</TableCell>
                <TableCell>{standard.hhhe_cumm}</TableCell>
                <TableCell>{standard.avg_fem}</TableCell>
                <TableCell>{standard.m_house_ps}</TableCell>
                <TableCell>{standard.select_he}</TableCell>
                <TableCell>{standard.hhhe_ps1}</TableCell>
                <TableCell>{standard.hhhe_ps2}</TableCell>
                <TableCell>{standard.cumm_depl}</TableCell>
                <TableCell>{standard.lirm1}</TableCell>
                <TableCell>{standard.lirm2}</TableCell>
                <TableCell>{standard.lirm3}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
