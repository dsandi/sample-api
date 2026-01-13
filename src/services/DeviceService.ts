interface ApiResponse<T> {
  data: Array<T>;
  success: boolean;
  total: number;
  error?: string;
}

const DEVICE_STATUSES = ["active", "maintenance", "retired"] as const;

type DeviceStatus = (typeof DEVICE_STATUSES)[number];

interface Device {
  id: string;
  name: string;
  status: DeviceStatus;
  lastServiceDate?: Date;
  firmwareVersion: string;
}

type NewDevice = Omit<Device, "id" | "lastServiceDate">;

type UpdateDevicePayload = Partial<
  Pick<Device, "name" | "status" | "firmwareVersion">
>;

// create an intersection

const isDeviceStatus = (status: string): status is DeviceStatus => {
  return DEVICE_STATUSES.includes(status as DeviceStatus);
};

function processDevices(
  devices: Device[],
  statusFilter: string,
  max: number,
): ApiResponse<Device> {
  if (!isDeviceStatus(statusFilter)) {
    return {
      success: false,
      data: [],
      total: 0,
      error: "Invalid status provided",
    };
  }
  const filtered: Device[] = [];

  for (const d of devices) {
    if (d.status === statusFilter) {
      filtered.push(d);
    }
    if (filtered.length === max) break;
  }

  return {
    success: true,
    data: filtered,
    total: filtered.length,
  };
}
