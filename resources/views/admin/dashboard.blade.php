@extends('layouts.admin')
@section('content')
<div class="row">
  <div class="col-md-4"><div class="card"><div class="card-body"><h5>Patients</h5><h3>{{ $patients }}</h3></div></div></div>
  <div class="col-md-4"><div class="card"><div class="card-body"><h5>Doctors</h5><h3>{{ $doctors }}</h3></div></div></div>
  <div class="col-md-4"><div class="card"><div class="card-body"><h5>Appointments</h5><h3>{{ $appointments }}</h3></div></div></div>
</div>
@endsection
