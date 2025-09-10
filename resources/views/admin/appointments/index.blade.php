@extends('layouts.admin')
@section('content')
<div class="d-flex justify-content-between mb-3">
  <h3>Appointments</h3>
  <a href="{{ route('admin.appointments.create') }}" class="btn btn-success">New Appointment</a>
</div>
<table class="table table-bordered">
  <thead><tr><th>ID</th><th>Patient</th><th>Doctor</th><th>Scheduled At</th><th>Status</th><th>Actions</th></tr></thead>
  <tbody>
    @foreach($list as $a)
    <tr>
      <td>{{ $a->id }}</td>
      <td>{{ $a->patient->name ?? '-' }}</td>
      <td>{{ $a->doctor->name ?? '-' }}</td>
      <td>{{ $a->scheduled_at }}</td>
      <td>{{ $a->status }}</td>
      <td>
        <a href="{{ route('admin.appointments.edit',$a->id) }}" class="btn btn-sm btn-primary">Edit</a>
        <form method="POST" action="{{ route('admin.appointments.destroy',$a->id) }}" style="display:inline">@csrf @method('DELETE')<button class="btn btn-sm btn-danger">Delete</button></form>
      </td>
    </tr>
    @endforeach
  </tbody>
</table>
{{ $list->links() }}
@endsection
