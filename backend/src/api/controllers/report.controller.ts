import { Request, Response, NextFunction } from 'express';
import { catchAsync } from '../../core/utils/catchAsync';
import { sendResponse } from '../../core/utils/sendResponse';
import { reportService } from '../../services/report.service';

// GET /api/v1/reports/dashboard
export const getDashboardStats = catchAsync(
  async (_req: Request, res: Response, _next: NextFunction) => {
    const stats = await reportService.getDashboardStats();
    sendResponse(res, { data: stats });
  },
);

// GET /api/v1/reports/sales
export const getSalesReport = catchAsync(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { startDate, endDate } = req.query as {
      startDate?: string;
      endDate?: string;
    };

    const result = await reportService.getSalesReport({
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
    });

    sendResponse(res, { data: result });
  },
);

// GET /api/v1/reports/inventory
export const getInventoryReport = catchAsync(
  async (_req: Request, res: Response, _next: NextFunction) => {
    const result = await reportService.getInventoryReport();
    sendResponse(res, { data: result });
  },
);
