'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { HardHat, Users, MapPin, Calendar, TrendingUp } from 'lucide-react';
import { mockLabour } from '@/lib/data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function LabourTracking() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Started': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalSites = mockLabour.length;
  const totalWorkers = mockLabour.reduce((sum, l) => sum + l.workersAssigned, 0);
  const avgProgress = Math.round(mockLabour.reduce((sum, l) => sum + l.progress, 0) / mockLabour.length);
  const activeSites = mockLabour.filter(l => l.status === 'In Progress' || l.status === 'Started').length;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Labour Tracking</h2>
        <p className="text-gray-500">Monitor site-wise work progress and labour allocation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Sites</CardTitle>
            <MapPin className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSites}</div>
            <p className="text-xs text-gray-500 mt-1">Out of {totalSites} total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Workers</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalWorkers}</div>
            <p className="text-xs text-gray-500 mt-1">Across all sites</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgProgress}%</div>
            <p className="text-xs text-gray-500 mt-1">Overall completion</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Contractors</CardTitle>
            <HardHat className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(mockLabour.map(l => l.contractor)).size}</div>
            <p className="text-xs text-gray-500 mt-1">Active contractors</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Site Progress Tracker</CardTitle>
          <CardDescription>Real-time monitoring of all active sites</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Site Name</TableHead>
                <TableHead>Contractor</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Workers</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Timeline</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockLabour.map((site) => (
                <TableRow key={site.id}>
                  <TableCell className="font-medium">{site.siteName}</TableCell>
                  <TableCell>{site.contractor}</TableCell>
                  <TableCell>{site.orderId}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span>{site.workersAssigned}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Progress value={site.progress} className="h-2 w-24" />
                      <p className="text-xs text-gray-500">{site.progress}%</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p className="text-gray-900">{site.startDate}</p>
                      <p className="text-gray-500 text-xs">to {site.expectedCompletion}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(site.status)}>{site.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">View Details</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl">
                        <DialogHeader>
                          <DialogTitle>{site.siteName}</DialogTitle>
                          <DialogDescription>Labour tracking and daily updates</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-gray-500">Contractor</Label>
                              <p className="font-medium">{site.contractor}</p>
                            </div>
                            <div>
                              <Label className="text-gray-500">Order Reference</Label>
                              <p className="font-medium">{site.orderId}</p>
                            </div>
                            <div>
                              <Label className="text-gray-500">Work Type</Label>
                              <p className="font-medium">{site.workType}</p>
                            </div>
                            <div>
                              <Label className="text-gray-500">Workers Assigned</Label>
                              <p className="font-medium">{site.workersAssigned} workers</p>
                            </div>
                            <div>
                              <Label className="text-gray-500">Start Date</Label>
                              <p className="font-medium">{site.startDate}</p>
                            </div>
                            <div>
                              <Label className="text-gray-500">Expected Completion</Label>
                              <p className="font-medium">{site.expectedCompletion}</p>
                            </div>
                          </div>

                          <div>
                            <Label className="text-gray-500 mb-2 block">Overall Progress</Label>
                            <div className="space-y-2">
                              <Progress value={site.progress} className="h-4" />
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Completed</span>
                                <span className="font-semibold">{site.progress}%</span>
                              </div>
                            </div>
                          </div>

                          {site.dailyUpdates.length > 0 && (
                            <div>
                              <h4 className="font-semibold mb-3">Daily Progress Updates</h4>
                              <div className="space-y-3">
                                {site.dailyUpdates.map((update, idx) => (
                                  <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                                    <div className="flex justify-between items-start mb-2">
                                      <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-gray-400" />
                                        <span className="font-medium text-sm">{update.date}</span>
                                      </div>
                                      <Badge variant="outline">{update.workers} workers</Badge>
                                    </div>
                                    <p className="text-sm text-gray-700">{update.workDone}</p>
                                    <div className="mt-2">
                                      <Progress value={update.progress} className="h-2" />
                                      <p className="text-xs text-gray-500 mt-1">Progress: {update.progress}%</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {site.dailyUpdates.length > 0 && (
                            <div>
                              <h4 className="font-semibold mb-3">Progress Trend</h4>
                              <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                  <LineChart data={site.dailyUpdates}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line 
                                      type="monotone" 
                                      dataKey="progress" 
                                      stroke="#3b82f6" 
                                      strokeWidth={2}
                                      name="Completion %" 
                                    />
                                    <Line 
                                      type="monotone" 
                                      dataKey="workers" 
                                      stroke="#10b981" 
                                      strokeWidth={2}
                                      name="Workers"
                                    />
                                  </LineChart>
                                </ResponsiveContainer>
                              </div>
                            </div>
                          )}

                          <div className="flex gap-2">
                            <Button variant="outline" className="flex-1">Add Daily Update</Button>
                            <Button variant="outline" className="flex-1">Generate Report</Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Site Progress Overview</CardTitle>
            <CardDescription>Completion status across all sites</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockLabour.map((site) => (
                <div key={site.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{site.siteName}</span>
                    <span className="text-sm text-gray-500">{site.progress}%</span>
                  </div>
                  <Progress value={site.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contractor Performance</CardTitle>
            <CardDescription>Active contractors and their sites</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.from(new Set(mockLabour.map(l => l.contractor))).map((contractor) => {
                const contractorSites = mockLabour.filter(l => l.contractor === contractor);
                const avgProgress = Math.round(
                  contractorSites.reduce((sum, s) => sum + s.progress, 0) / contractorSites.length
                );
                const totalWorkers = contractorSites.reduce((sum, s) => sum + s.workersAssigned, 0);

                return (
                  <div key={contractor} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{contractor}</h4>
                      <Badge variant="outline">{contractorSites.length} sites</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-500">Total Workers:</span>
                        <span className="ml-2 font-medium">{totalWorkers}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Avg Progress:</span>
                        <span className="ml-2 font-medium">{avgProgress}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
