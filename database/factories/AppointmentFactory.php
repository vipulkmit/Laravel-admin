<?php
namespace Database\Factories;
use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Appointment;
use App\Models\Patient;
use App\Models\Doctor;

class AppointmentFactory extends Factory {
    protected $model = Appointment::class;
    public function definition(){
        $patient = Patient::inRandomOrder()->first()?->id ?? 1;
        $doctor = Doctor::inRandomOrder()->first()?->id ?? 1;
        return [
            'patient_id' => $patient,
            'doctor_id' => $doctor,
            'scheduled_at' => $this->faker->dateTimeBetween('-1 month', '+1 month'),
            'status' => $this->faker->randomElement(['scheduled','completed','cancelled']),
        ];
    }
}
